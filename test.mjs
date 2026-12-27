import test from "node:test";
import assert from "node:assert/strict";
import WebSocket from "ws";
import { Room } from "./engine.mjs";
import { setTimeout as wait } from "node:timers/promises";
test("Private state, illegal votes, timeout, host migration", () => {
  const r = new Room();
  let [a, b, c] = ["A", "B", "C"].map((name) => r.join({ name }));
  function act(p, type, value) {
    r.action(p.id, { type, value, serial: r.serial });
  }
  assert.throws(() => act(b, "start"));
  act(a, "start");
  act(a, "write", "SECRET");
  assert(!JSON.stringify(r.view(c.id)).includes("SECRET"));
  assert.throws(() => act(a, "write", "another"));
  act(b, "write", "second");
  r.advance();
  while (r.phase === "read") r.advance();
  let s = r.view(a.id);
  assert(!JSON.stringify(s).includes("author"));
  assert(!JSON.stringify(s).includes(a.token));
  assert.throws(() => act(a, "vote", s.choices.find((o) => o.mine).id));
  act(a, "vote", s.choices.find((o) => !o.mine).id);
  assert.throws(() => act(a, "vote", s.choices.find((o) => !o.mine).id));
  r.drop(a.id);
  assert.equal(r.host, b.id);
  assert.equal(r.join({ token: a.token }).id, a.id);
  r.advance();
  assert.equal(b.score, 1);
  act(b, "next");
  r.advance();
  assert.equal(r.phase, "empty");
  act(b, "next");
  assert.equal(r.round, 2);
});
const port = process.env.TEST_PORT || 4173;
const code =
  "T" +
  crypto
    .randomUUID()
    .replace(/[^a-f]/g, "")
    .padEnd(4, "a")
    .slice(0, 4)
    .toUpperCase();
const all = [];
async function until(check) {
  for (let i = 0; i < 600; i++) {
    let err = all.find((x) => x.error);
    if (err) throw Error(err.error);
    if (check()) return;
    await wait(10);
  }
  throw Error("Timeout " + all[0]?.state?.phase + " " + check);
}
function connect(i, token) {
  const ws = new WebSocket("ws://127.0.0.1:" + port + "/ws/" + code, {
    origin: "http://127.0.0.1:" + port,
  });
  const client = {
    ws,
    send(type, value) {
      ws.send(JSON.stringify({ type, value, serial: this.state.serial }));
    },
  };
  ws.on("open", () =>
    ws.send(
      JSON.stringify(
        token ? { token } : { name: "Player" + i, create: i === 0 },
      ),
    ),
  );
  ws.on("error", (e) => (client.error = e.message));
  ws.on("message", (raw) => {
    let d = JSON.parse(raw);
    if (d.error) client.error = d.error;
    else if (d.token) client.token = d.token;
    else client.state = d;
  });
  return client;
}
test("20 connected players, four games, capacity and session recovery", async (t) => {
  t.after(() => all.forEach((x) => x.ws.close()));
  const host = connect(0);
  all.push(host);
  await until(() => host.state);
  for (let i = 1; i < 20; i++) all.push(connect(i));
  await until(() => all.every((x) => x.state?.players.length === 20));
  const extra = connect(21);
  await until(() => extra.error);
  assert.match(extra.error, /full/);
  extra.ws.close();
  const old = all[4];
  old.ws.close();
  await until(() => host.state.players.some((p) => !p.online));
  all[4] = connect(4, old.token);
  await until(() => all[4].state);
  assert.equal(all[4].state.id, old.state.id);
  async function advance(type) {
    const n = host.state.serial;
    host.send(type);
    await until(() => all.every((x) => x.state.serial > n));
  }
  for (const pack of ["classic", "after"])
    for (const g of ["fill", "who", "hot", "red"]) {
      if (pack === "after") {
        if (host.state.pack !== pack) {
          host.send("pack", pack);
          await until(() => all.every((x) => x.state.pack === pack));
        }
        assert.equal(host.state.ready, false);
        all.forEach((x) => x.send("optIn", true));
        await until(() => all.every((x) => x.state.ready));
      }

      host.send("game", g);
      host.send("rounds", 1);
      await advance("start");
      assert.equal(host.state.game, g);
      if (pack === "after")
        assert(decks.after[g].some((c) => c.prompt === host.state.prompt));
      all.forEach((x, i) => x.send("write", "Answer " + i));
      await until(() => all.every((x) => x.state.phase !== "write"));
      while (host.state.phase === "read") await advance("next");
      let turns = 0;
      while (host.state.phase === "vote") {
        turns++;
        const author = Number(host.state.card?.split(" ")[1]);
        let n = 0;
        for (const x of all) {
          const s = x.state;
          if (s.mine) continue;
          x.send(
            "vote",
            g === "hot"
              ? n++ % 2
                ? "yes"
                : "no"
              : g === "who"
                ? all[author].state.id
                : s.choices.find((o) => !o.mine).id,
          );
        }
        await until(() => all.every((x) => x.state.phase === "results"));
        assert.equal(
          host.state.result.total,
          g === "hot" || g === "who" ? 19 : 20,
        );
        await advance("next");
      }
      assert.equal(host.state.phase, "final");
      assert.equal(turns, g === "hot" || g === "who" ? 20 : 1);
      assert.equal(
        host.state.players.reduce((a, p) => a + p.score, 0),
        g === "who" ? 380 : g === "hot" ? 180 : 20,
      );
      console.log(pack, g, turns, "ballots passed");
      await advance("lobby");
    }
});

import { decks } from "./decks/index.mjs";
const groupGames = ["fill", "who", "hot", "red"];
const onlyGroup = (pack) =>
  Object.fromEntries(groupGames.map((game) => [game, pack[game]]));
const afterHours = onlyGroup(decks.after),
  classic = onlyGroup(decks.classic);
import { practice } from "./practice.mjs";
test("Each adult prompt has matching bot replies and fits the answer format", () => {
  const seen = new Set();
  for (const [g, deck] of Object.entries(afterHours)) {
    assert(deck.length >= 35);
    for (const { prompt, replies } of deck) {
      assert(!seen.has(prompt));
      seen.add(prompt);
      if (g !== "who") assert(prompt.split("___").length >= 2);
      assert.equal(new Set(replies).size, 3);
      assert(replies.every((x) => x.trim() && x.length <= 140));
    }
  }
  assert.equal(
    seen.size,
    Object.values(afterHours).reduce((n, deck) => n + deck.length, 0),
  );
});
test("Adult opt-in, late join, pass, vote, and lobby reset", () => {
  const r = new Room();
  const [a, b, c] = ["a", "b", "c"].map((name) => r.join({ name }));
  const move = (p, type, value) =>
    r.action(p.id, { type, value, serial: r.serial });
  assert.throws(() => move(c, "pack", "after"));
  move(a, "pack", "after");
  move(a, "optIn", true);
  move(c, "optIn", true);
  assert.throws(() => move(a, "start"), /opt in/);
  move(b, "optIn", true);
  const d = r.join({ name: "d" });
  assert(!r.ready);
  move(d, "optIn", true);
  assert(r.ready);
  move(d, "optIn", false);
  assert(!r.ready);
  r.drop(d.id, true);
  move(a, "start");
  move(a, "pass");
  assert.equal(r.view(a.id).passed, true);
  assert.equal(r.view(b.id).passed, false);
  assert(!JSON.stringify(r.view(c.id)).includes("optIns"));
  assert.throws(() => move(a, "write", "late"));
  move(b, "write", "first");
  move(c, "write", "second");
  assert.equal(r.phase, "read");
  while (r.phase === "read") r.advance();
  move(a, "vote", r.cards[0].id);
  assert(r.view(a.id).vote);
  move(a, "lobby");
  assert(!r.ready);
  move(a, "pack", "classic");
  assert(r.ready);
});
test("Solo bots submit, play continues after a pass", async (t) => {
  let state;
  const send = practice("who", (s) => (state = s));
  t.after(() => send("leave"));
  send("pack", "after");
  assert.throws(() => send("start"), /opt in/);
  send("optIn", true);
  send("start");
  send("pass");
  await until(() => state.phase === "vote");
  assert.equal(state.count, 3);
  assert(
    decks.after.who
      .find((c) => c.prompt === state.prompt)
      .replies.includes(state.card),
  );
});

import { drawChoice, landing, pickCard, topics } from "./wheel.mjs";
test("Both packs have short single-step prompts and three bot replies", () => {
  const all = new Set();
  for (const pack of [classic, afterHours])
    for (const [game, deck] of Object.entries(pack))
      for (const { prompt, replies } of deck) {
        assert(prompt.length <= 80, prompt);
        assert.equal(
          prompt.split("___").length,
          game === "who" ? 1 : 2,
          prompt,
        );
        assert.equal(replies.length, 3, prompt);
        assert.equal(new Set(replies).size, 3, prompt);
        assert(replies.every((r) => r.trim() && r.length <= 140));
        all.add(prompt);
      }
  assert(all.size >= 750);
});
test("Wheel points at selected name, no skipped or back-to-back players for 2–20 names", () => {
  for (let size = 2; size <= 20; size++) {
    let rotation = 0,
      prev = -1;
    for (let round = 0; round < 3; round++) {
      let ids = Array.from({ length: size }, (_, i) => i);
      for (let k = 0; k < size; k++) {
        const i = drawChoice(ids, prev);
        assert(ids.includes(i));
        assert.notEqual(i, prev);
        const next = landing(rotation, i, size);
        assert(next - rotation >= 1439.999);
        const angle = (next + (i * 360) / size) % 360;
        assert(Math.min(angle, 360 - angle) < 0.000001);
        rotation = next;
        prev = i;
        ids = ids.filter((p) => p !== i);
      }
      assert.equal(ids.length, 0);
    }
  }
});
test("All Truth or Dare cards cycle without repeats", () => {
  const all = new Set();
  for (const pack of Object.values(topics))
    for (const deck of Object.values(pack)) {
      let seen = [];
      for (let i = 0; i < deck.length; i++) {
        const q = pickCard(deck, seen);
        assert(deck.includes(q));
        assert(q.length <= 95);
        all.add(q);
      }
      const last = seen.at(-1);
      assert.notEqual(pickCard(deck, seen), last);
      assert.equal(seen.length, 1);
    }
  assert(all.size >= 450);
});

test("Expanded prompt decks are large and unique within each pack", async () => {
  const { topics } = await import("./wheel.mjs");
  for (const pack of [classic, afterHours]) {
    for (const deck of Object.values(pack)) {
      assert(deck.length >= 35);
      assert.equal(new Set(deck.map((x) => x.prompt)).size, deck.length);
      assert(deck.every((x) => x.replies.length === 3));
    }
  }
  for (const pack of Object.values(topics))
    for (const [type, deck] of Object.entries(pack)) {
      assert(deck.length >= (type === "together" ? 20 : 80));
      assert.equal(new Set(deck).size, deck.length);
    }
});
