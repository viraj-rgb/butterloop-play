import test from "node:test";
import assert from "node:assert/strict";
import { Room, games } from "./engine.mjs";
import { sameWord, MAX_CLUES, MAX_TRIES } from "./duo.mjs";
import { decks } from "./decks/index.mjs";
import { decodeSeen, drawCard, encodeSeen } from "./seen.mjs";
import { practice } from "./practice.mjs";
import { setTimeout as wait } from "node:timers/promises";

function table(game, names = ["Asha", "Ben"], rounds) {
  const room = new Room();
  const players = names.map((name) => room.join({ name }));
  const act = (p, type, value) =>
    room.action(p.id, { type, value, serial: room.serial });
  act(players[0], "game", game);
  if (rounds) act(players[0], "rounds", rounds);
  return { room, players, act };
}
const subjectOf = ({ room, players }) =>
  players.find((p) => p.id === room.duo.subject);
const otherOf = (t) => t.players.find((p) => p.id !== t.room.duo.subject);

test("Two players can start two-player games but not group games", () => {
  for (const [key, game] of Object.entries(games)) {
    const t = table(key);
    if (game.min === 2) {
      t.act(t.players[0], "start");
      assert.notEqual(t.room.phase, "lobby");
    } else assert.throws(() => t.act(t.players[0], "start"), /at least 3/);
  }
  const three = table("meld", ["A", "B", "C"]);
  assert.throws(() => three.act(three.players[0], "start"), /for 2 players/);
});

test("Know Me: secret picks, one point per right guess, both take a turn", () => {
  const t = table("know", undefined, 3);
  t.act(t.players[0], "start");
  const first = subjectOf(t);
  t.act(first, "pick", 2);
  assert.throws(() => t.act(first, "pick", 1));
  const hidden = t.room.view(otherOf(t).id).duo;
  assert.equal(hidden.picks, null);
  assert.equal(hidden.outcome, null);
  assert.throws(() => t.act(otherOf(t), "pick", 9));
  t.act(otherOf(t), "pick", 2);
  assert.equal(t.room.phase, "reveal");
  assert.equal(otherOf(t).score, 1);
  assert.equal(first.score, 0);
  t.act(otherOf(t), "next");
  assert.notEqual(subjectOf(t).id, first.id);
  t.act(subjectOf(t), "pick", 0);
  t.act(otherOf(t), "pick", 1);
  t.act(t.players[0], "next");
  assert.equal(t.room.round, 2);
});

test("Know Me: a pass or a timeout by the subject skips the card", () => {
  const t = table("know");
  t.act(t.players[0], "start");
  t.act(subjectOf(t), "pass");
  assert.equal(t.room.duo.outcome.skipped, true);
  t.act(t.players[0], "next");
  t.act(otherOf(t), "pick", 0);
  t.room.advance();
  assert.equal(t.room.duo.outcome.skipped, true);
  assert.deepEqual(
    t.players.map((p) => p.score),
    [0, 0],
  );
});

test("In Sync: only a match scores for two, majority scores in a group", () => {
  const t = table("sync");
  t.act(t.players[0], "start");
  t.players.forEach((p) => t.act(p, "pick", 1));
  assert.deepEqual(
    t.players.map((p) => p.score),
    [1, 1],
  );
  t.act(t.players[1], "next");
  t.act(t.players[0], "pick", 0);
  t.act(t.players[1], "pick", 1);
  assert.deepEqual(
    t.players.map((p) => p.score),
    [1, 1],
  );
  assert.deepEqual(t.room.tally, { hits: 1, total: 2 });
  const g = table("sync", ["A", "B", "C"]);
  g.act(g.players[0], "start");
  [0, 0, 1].forEach((side, i) => g.act(g.players[i], "pick", side));
  assert.deepEqual(
    g.players.map((p) => p.score),
    [1, 1, 0],
  );
});

test("Never Ever: guesses about the others score", () => {
  const t = table("never");
  t.act(t.players[0], "start");
  t.act(t.players[0], "pick", { did: true, guess: 0 });
  t.act(t.players[1], "pick", { did: false, guess: 0 });
  assert.deepEqual(
    t.players.map((p) => p.score),
    [1, 0],
  );
  assert.deepEqual(t.room.duo.outcome.did, [t.players[0].id]);
  t.act(t.players[0], "next");
  assert.throws(() => t.act(t.players[0], "pick", { did: "yes", guess: 0 }));
  assert.throws(() => t.act(t.players[0], "pick", null));
});

test("One Word Clue: secrecy, clue rules, fewer clues score more", () => {
  const t = table("clue");
  t.act(t.players[0], "start");
  t.room.duo.word = "umbrella";
  const giver = subjectOf(t),
    guesser = otherOf(t);
  assert.equal(t.room.view(giver.id).duo.word, "umbrella");
  const view = t.room.view(guesser.id);
  assert(!JSON.stringify(view).includes("umbrella"));
  assert.equal(view.q, null);
  assert.throws(() => t.act(giver, "clue", "two words"), /One word/);
  assert.throws(() => t.act(giver, "clue", "Umbrellas"), /gives away/);
  assert.throws(() => t.act(guesser, "clue", "rain"));
  t.act(giver, "clue", "rain");
  t.act(guesser, "guess", "cloud");
  assert.equal(t.room.phase, "clue");
  assert.throws(() => t.act(giver, "clue", "Rain"), /already/);
  t.act(giver, "clue", "handle");
  t.act(guesser, "guess", "Umbrela");
  assert.equal(t.room.phase, "reveal");
  assert.deepEqual(
    t.players.map((p) => p.score),
    [3, 3],
  );
  t.act(guesser, "next");
  for (let i = 0; i < MAX_CLUES; i++) {
    t.room.advance();
    if (t.room.phase === "guess") t.room.advance();
  }
  assert.equal(t.room.phase, "reveal");
  assert.equal(t.room.duo.outcome.points, 0);
});

test("Mind Meld: new words become the pair until both match", () => {
  const t = table("meld");
  t.act(t.players[0], "start");
  const [a, b] = t.players;
  assert.throws(() => t.act(a, "word", t.room.duo.pair[0]), /been used/);
  t.act(a, "word", "zeppelin");
  assert.equal(t.room.view(b.id).duo.log.length, 0);
  assert(!JSON.stringify(t.room.view(b.id)).includes("zeppelin"));
  t.act(b, "word", "kumquat");
  assert.deepEqual(t.room.duo.pair, ["zeppelin", "kumquat"]);
  assert.throws(() => t.act(a, "word", "Kumquat"), /been used/);
  t.act(a, "word", "Fruitbowls");
  t.act(b, "word", "fruit bowl");
  assert.equal(t.room.duo.outcome.matched, true);
  assert.equal(a.score, MAX_TRIES - 1);
  t.act(a, "next");
  for (let i = 0; i < MAX_TRIES; i++) t.room.advance();
  assert.equal(t.room.phase, "reveal");
  assert.equal(t.room.duo.outcome.matched, false);
});

test("Two Truths: the lie stays hidden and fooling people scores", () => {
  const t = table("bluff");
  t.act(t.players[0], "start");
  assert.throws(() =>
    t.act(t.players[0], "bluff", { truths: ["same", "same"], lie: "x" }),
  );
  t.players.forEach((p) =>
    t.act(p, "bluff", {
      truths: [p.name + " t1", p.name + " t2"],
      lie: p.name + " lie",
    }),
  );
  assert.equal(t.room.phase, "spot");
  const author = subjectOf(t),
    spotter = otherOf(t);
  const view = t.room.view(spotter.id).duo;
  assert.equal(view.items.length, 3);
  assert(view.items.every((item) => typeof item === "string"));
  assert.throws(() => t.act(author, "pick", 0));
  const lie = t.room.duo.items.findIndex((item) => item.lie);
  t.act(spotter, "pick", (lie + 1) % 3);
  assert.equal(author.score, 1);
  t.act(spotter, "next");
  assert.equal(subjectOf(t).id, spotter.id);
  t.act(
    author,
    "pick",
    t.room.duo.items.findIndex((item) => item.lie),
  );
  assert.equal(author.score, 2);
});

test("Two Truths: a round nobody wrote for can be retried", () => {
  const t = table("bluff");
  t.act(t.players[0], "start");
  t.room.advance();
  assert.equal(t.room.phase, "empty");
  t.act(t.players[0], "next");
  assert.equal(t.room.phase, "bluff");
  assert.equal(t.room.round, 1);
});

test("Double taps on Next are ignored and a lone player waits", () => {
  const t = table("sync");
  t.act(t.players[0], "start");
  t.players.forEach((p) => t.act(p, "pick", 0));
  const serial = t.room.serial;
  t.room.drop(t.players[1].id);
  assert.throws(() => t.act(t.players[0], "next"), /reconnect/);
  t.room.join({ token: t.players[1].token });
  for (const p of t.players) t.room.action(p.id, { type: "next", serial });
  assert.equal(t.room.round, 2);
  assert.equal(t.room.phase, "pick");
});

test("Every two-player game reaches the final and survives a storage round trip", () => {
  for (const [key, game] of Object.entries(games)) {
    if (!game.duo) continue;
    const t = table(key, undefined, game.roundOptions[0]);
    t.act(t.players[0], "start");
    for (let i = 0; i < 400 && t.room.phase !== "final"; i++) {
      t.room = Object.assign(new Room(), structuredClone({ ...t.room }));
      t.players = t.room.players;
      if (t.room.phase === "bluff")
        t.players.forEach((p) =>
          t.room.action(p.id, {
            type: "bluff",
            value: { truths: ["a", "b"], lie: "c" },
            serial: t.room.serial,
          }),
        );
      else t.room.advance();
      t.players.forEach((p) => t.room.view(p.id));
    }
    assert.equal(t.room.phase, "final", key);
  }
});

test("Word matching forgives slips but not different words", () => {
  for (const [a, b] of [
    ["Kiss", "kisses"],
    ["Café", "cafe"],
    ["umbrela", "umbrella"],
    ["ice cream", "Ice-Cream"],
    ["gaurds", "guards"],
    ["समोसा", "समोसा"],
  ])
    assert(sameWord(a, b), a + " / " + b);
  for (const [a, b] of [
    ["mountain", "fountain"],
    ["cat", "cart"],
    ["", ""],
    ["!!", "??"],
  ])
    assert(!sameWord(a, b), a + " / " + b);
});

test("Cards never repeat until a deck is finished, across rooms too", () => {
  const size = 200;
  let seen = [];
  for (let room = 0; room < 10; room++) {
    let used = [];
    for (let i = 0; i < 20; i++) {
      const next = drawCard(size, used, seen);
      assert(!seen.includes(next.index) && !used.includes(next.index));
      used = next.used;
    }
    seen = decodeSeen(encodeSeen([...seen, ...used], size), size);
  }
  assert.equal(seen.length, size);
  const again = drawCard(size, [], seen);
  assert(again.index >= 0 && again.index < size);
});

test("A room avoids cards any phone has already played", () => {
  const t = table("never");
  const size = decks.classic.never.length,
    left = [3, 77];
  const all = Array.from({ length: size }, (_, i) => i);
  t.act(t.players[1], "seen", {
    key: "never",
    bits: encodeSeen(
      all.filter((i) => !left.includes(i)),
      size,
    ),
  });
  for (const junk of [
    null,
    { key: "nope", bits: "" },
    { key: "never", bits: "%%%" },
    { key: "never", bits: 4 },
  ])
    t.act(t.players[0], "seen", junk);
  t.act(t.players[0], "start");
  const first = t.room.q;
  assert(left.includes(first));
  t.room.advance();
  t.room.advance();
  assert(left.includes(t.room.q) && t.room.q !== first);
});

test("New decks are large, unique and well formed", () => {
  const minimum = { know: 110, sync: 150, never: 180, clue: 130, bluff: 40 };
  for (const pack of Object.values(decks))
    for (const [game, least] of Object.entries(minimum)) {
      const deck = pack[game];
      assert(deck.length >= least, game + " " + deck.length);
      assert.equal(
        new Set(deck.map((c) => c.prompt.toLowerCase())).size,
        deck.length,
      );
      const options = { know: 4, sync: 2 }[game];
      if (options)
        for (const card of deck)
          assert.equal(new Set(card.options).size, options, card.prompt);
      // Phones send one bit per card and the server caps the message.
      assert(encodeSeen([], deck.length).length <= 400);
    }
});

test("Bots play the pick games to the end of a turn", async (t) => {
  for (const game of ["know", "sync", "never"]) {
    let state;
    const send = practice(game, (s) => (state = s));
    t.after(() => send("leave"));
    send("start");
    send("pick", game === "never" ? { did: true, guess: 1 } : 0);
    for (let i = 0; i < 500 && state.phase === "pick"; i++) await wait(10);
    assert.equal(state.phase, "reveal", game);
    send("leave");
  }
});
