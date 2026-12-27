import { Room, games } from "./engine.mjs";
const pickAny = (n) => Math.floor(Math.random() * n);
const botPick = (r) =>
  r.game === "never"
    ? { did: Math.random() < 0.5, guess: pickAny(r.live.length) }
    : pickAny(r.duo.options.length);
export function practice(game, render) {
  const room = new Room();
  const me = room.join({ name: "Player", avatar: 0 });
  const bots = ["Mira", "Dev", "Jo"].map((name, i) =>
    room.join({ name: name + " · Bot", avatar: i + 1 }),
  );
  room.game = game;
  room.rounds = games[game].roundOptions[0];
  let responses = [];
  let timers = [],
    last = -1;
  function update() {
    const r = room;
    render({ ...structuredClone(r.view(me.id)), id: me.id, practice: true });
    if (last === r.serial) return;
    last = r.serial;
    timers.forEach(clearTimeout);
    timers = [];
    if (r.until)
      timers.push(
        setTimeout(
          () => {
            r.advance();
            update();
          },
          Math.max(0, r.until - Date.now() + 10),
        ),
      );
    if (!["write", "vote", "pick"].includes(r.phase)) return;
    if (r.phase === "write") {
      responses = [...r.deck[r.q].replies];
      for (let n = responses.length - 1; n > 0; n--) {
        const k = Math.floor(Math.random() * (n + 1));
        [responses[n], responses[k]] = [responses[k], responses[n]];
      }
    }
    bots.forEach((b, i) =>
      timers.push(
        setTimeout(
          () => {
            if (!r.eligible.includes(b) || Date.now() >= r.until) return;
            let value;
            if (r.phase === "write") value = responses[i];
            else if (r.phase === "pick") value = botPick(r);
            else if (r.game === "hot")
              value = Math.random() < 0.5 ? "yes" : "no";
            else {
              const ids =
                r.game === "who"
                  ? r.players.filter((p) => p !== b)
                  : r.cards.filter((c) => c.author !== b.id);
              value = ids[Math.floor(Math.random() * ids.length)].id;
            }
            act(r.phase, value, b.id);
          },
          850 + i * 760,
        ),
      ),
    );
  }
  function act(type, value, id = me.id) {
    if (type === "leave") {
      timers.forEach(clearTimeout);
      return;
    }
    room.action(id, { type, value, serial: room.serial });
    if (type === "game") room.rounds = games[value].roundOptions[0];
    if (room.phase === "lobby" && room.pack === "after") {
      for (const bot of bots)
        if (!room.optIns.includes(bot.id))
          room.action(bot.id, {
            type: "optIn",
            value: true,
            serial: room.serial,
          });
    }
    update();
  }
  update();
  return act;
}
