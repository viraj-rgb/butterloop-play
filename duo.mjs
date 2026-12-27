// Rules for the games that work with two people (most scale up to a full room).
// State lives on room.duo as plain data so a Durable Object can store it.
import { check, clean, shuffle } from "./util.mjs";
import { decks } from "./decks/index.mjs";

export const MAX_CLUES = 4;
export const MAX_TRIES = 8;
const MAX_SUBJECTS = 4; // turns per round when each turn is about one person
const TIME = { pick: 40, clue: 60, guess: 45, word: 45, bluff: 150, spot: 45 };

export const duoGames = {
  meld: {
    name: "Mind Meld",
    sub: "Land on the same word",
    hint: "You both see two words. Each of you secretly types one word that connects them. No match? Your two new words become the next pair. Keep closing in until you type the same word. No repeats, eight tries.",
    min: 2,
    max: 2,
    roundOptions: [1, 3, 5],
    rounds: 3,
    bots: false,
    team: true,
  },
  know: {
    name: "Know Me?",
    sub: "Guess their answer",
    hint: "One player answers a question about themselves in secret. Everyone else guesses what they picked. One point per correct guess, then swap.",
    min: 2,
    max: 20,
    roundOptions: [3, 5, 10],
    rounds: 3,
    bots: true,
  },
  sync: {
    name: "In Sync",
    sub: "Would you rather, together",
    hint: "Everyone secretly picks a side. With two players you score together when you match. In a bigger group, a point goes to everyone on the majority side.",
    min: 2,
    max: 20,
    roundOptions: [5, 10, 20],
    rounds: 10,
    bots: true,
    team: true,
  },
  never: {
    name: "Never Ever",
    sub: "Own up, then guess",
    hint: "Read the “Never have I ever”. Say whether you have, then guess about the others. A correct guess earns a point. Answers are shown to everyone at the end of each turn.",
    min: 2,
    max: 20,
    roundOptions: [5, 10, 20],
    rounds: 10,
    bots: true,
  },
  clue: {
    name: "One Word Clue",
    sub: "Crack the secret word",
    hint: "One player sees a secret word and gives a one-word clue. Everyone else guesses. Four clues at most, and fewer clues means more points for you both. Then swap.",
    min: 2,
    max: 20,
    roundOptions: [1, 3, 5],
    rounds: 3,
    bots: false,
    team: true,
  },
  bluff: {
    name: "Two Truths",
    sub: "Spot the lie",
    hint: "Write two true things and one lie about yourself. Others try to spot the lie. A point for spotting it, and a point to the liar for each person fooled.",
    min: 2,
    max: 20,
    roundOptions: [1, 2, 3],
    rounds: 2,
    bots: false,
  },
};

export const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^\p{L}\p{M}\p{N}]/gu, "");
// One missing, doubled or swapped letter. A different letter is a different word.
function nearlySame(a, b) {
  if (a.length > b.length) [a, b] = [b, a];
  if (a.length < 5 || b.length - a.length > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
  return (
    a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)
  );
}
export function sameWord(x, y) {
  const a = norm(x),
    b = norm(y);
  if (!a || !b) return false;
  return (
    a === b ||
    a + "s" === b ||
    b + "s" === a ||
    a + "es" === b ||
    b + "es" === a ||
    nearlySame(a, b)
  );
}

const award = (room, id, points) => {
  const player = room.players.find((p) => p.id === id);
  if (player) player.score += points;
};
const allIn = (room, ids) =>
  ids.every((id) => Object.hasOwn(room.duo.picks, id));
const liveIds = (room) => room.live.map((p) => p.id);
const guessers = (room) =>
  liveIds(room).filter((id) => id !== room.duo.subject);
const start = (room, phase) => room.go(phase, TIME[phase]);

function nextSubject(room) {
  const ids = room.players.map((p) => p.id),
    live = new Set(liveIds(room));
  for (let i = 0; i < ids.length; i++) {
    const id = ids[room.cursor++ % ids.length];
    if (live.has(id)) return id;
  }
  return ids[0];
}
const firstPhase = {
  know: "pick",
  sync: "pick",
  never: "pick",
  clue: "clue",
  meld: "word",
};

function startTurn(room) {
  const { game } = room,
    d = room.duo;
  Object.assign(d, { picks: {}, log: [], outcome: null, subject: null });
  if (game === "bluff") {
    d.subject = d.authors[d.turn - 1];
    d.items = d.sets[d.subject];
    return start(room, "spot");
  }
  if (game === "meld") {
    const [a, b] = shuffle([...decks[room.pack].meld]).slice(0, 2);
    d.pair = [a.prompt, b.prompt];
    d.past = [...d.pair];
    room.prompt = null;
    return start(room, "word");
  }
  const card = room.draw();
  if (game === "know" || game === "clue") d.subject = nextSubject(room);
  d.options = card.options || null;
  if (game === "clue") {
    d.word = card.prompt;
    room.prompt = null;
  }
  start(room, firstPhase[game]);
}

export function begin(room) {
  const perPerson = room.game === "know" || room.game === "clue";
  room.duo = {
    turn: 1,
    turns: perPerson ? Math.min(room.live.length, MAX_SUBJECTS) : 1,
    picks: {},
    sets: {},
  };
  if (room.game === "bluff") {
    room.draw();
    return start(room, "bluff");
  }
  startTurn(room);
}

const whole = (value, limit) =>
  Number.isInteger(value) && value >= 0 && value < limit;

const moves = {
  pick(room, id, value) {
    const d = room.duo;
    check(
      (room.phase === "pick" || room.phase === "spot") &&
        !Object.hasOwn(d.picks, id),
    );
    if (room.phase === "spot") {
      check(id !== d.subject && whole(value, d.items.length));
      d.picks[id] = value;
      return allIn(room, guessers(room));
    }
    if (room.game === "never") {
      check(
        typeof value?.did === "boolean" &&
          whole(value.guess, room.players.length),
      );
      d.picks[id] = { did: value.did, guess: value.guess };
    } else {
      check(whole(value, d.options.length));
      d.picks[id] = value;
    }
    return allIn(room, liveIds(room));
  },
  pass(room, id) {
    const d = room.duo;
    check(room.phase === "pick" && !Object.hasOwn(d.picks, id));
    d.picks[id] = null;
    return id === d.subject || allIn(room, liveIds(room));
  },
  clue(room, id, value) {
    const d = room.duo;
    check(room.phase === "clue" && id === d.subject);
    const text = clean(value, 24),
      plain = norm(text);
    check(plain && !/\s/.test(text), "One word only.");
    check(
      !d.word
        .split(/[\s-]+/)
        .map(norm)
        .some(
          (part) =>
            part.length > 2 &&
            (plain.includes(part) ||
              (plain.length > 2 && part.includes(plain))),
        ),
      "That gives away the word. Try another clue.",
    );
    check(
      !d.log.some((turn) => turn.clue && norm(turn.clue) === plain),
      "You already used that clue.",
    );
    d.log.push({ clue: text, guesses: [] });
    d.picks = {};
    start(room, "guess");
    return false;
  },
  guess(room, id, value) {
    const d = room.duo;
    check(
      room.phase === "guess" && id !== d.subject && !Object.hasOwn(d.picks, id),
    );
    const text = clean(value, 40);
    check(norm(text), "Type a word.");
    d.picks[id] = text;
    d.log.at(-1).guesses.push({ id, text, ok: sameWord(text, d.word) });
    return allIn(room, guessers(room));
  },
  word(room, id, value) {
    const d = room.duo;
    check(room.phase === "word" && !Object.hasOwn(d.picks, id));
    const text = clean(value, 30);
    check(norm(text), "Type a word.");
    check(
      !d.past.some((old) => norm(old) === norm(text)),
      "That word has been used. Try a new one.",
    );
    d.picks[id] = text;
    return allIn(room, liveIds(room));
  },
  bluff(room, id, value) {
    const d = room.duo;
    check(room.phase === "bluff" && !Object.hasOwn(d.sets, id));
    check(Array.isArray(value?.truths) && value.truths.length === 2);
    const items = [
      ...value.truths.map((text) => ({ text: clean(text, 100), lie: false })),
      { text: clean(value.lie, 100), lie: true },
    ];
    check(
      new Set(items.map((item) => norm(item.text) || item.text)).size === 3,
      "Write three different things.",
    );
    d.sets[id] = shuffle(items);
    return liveIds(room).every((player) => Object.hasOwn(d.sets, player));
  },
};
export const isDuoMove = (type) => Object.hasOwn(moves, type);
export function act(room, id, type, value) {
  if (moves[type](room, id, value)) advance(room);
}

const settle = {
  know(room) {
    const d = room.duo,
      answer = d.picks[d.subject];
    if (answer === undefined || answer === null) return { skipped: true };
    const right = Object.keys(d.picks).filter(
      (id) => id !== d.subject && d.picks[id] === answer,
    );
    right.forEach((id) => award(room, id, 1));
    return { answer, right };
  },
  sync(room) {
    const d = room.duo,
      ids = Object.keys(d.picks).filter((id) => d.picks[id] !== null);
    if (ids.length < 2) return { skipped: true };
    const sides = [0, 1].map((side) =>
        ids.filter((id) => d.picks[id] === side),
      ),
      matched = !sides[0].length || !sides[1].length,
      right =
        sides[0].length === sides[1].length
          ? []
          : sides[0].length > sides[1].length
            ? sides[0]
            : sides[1];
    // Two players split one each, so only a real match can score.
    right.forEach((id) => award(room, id, 1));
    room.tally.total++;
    if (matched) room.tally.hits++;
    return { sides, matched, right };
  },
  never(room) {
    const d = room.duo,
      ids = Object.keys(d.picks).filter((id) => d.picks[id] !== null);
    if (ids.length < 2) return { skipped: true };
    const did = ids.filter((id) => d.picks[id].did),
      miss = Object.fromEntries(
        ids.map((id) => [
          id,
          Math.abs(did.filter((x) => x !== id).length - d.picks[id].guess),
        ]),
      ),
      best = ids.length === 2 ? 0 : Math.min(...Object.values(miss)),
      right = ids.filter((id) => miss[id] === best);
    right.forEach((id) => award(room, id, 1));
    return { did, not: ids.filter((id) => !did.includes(id)), right };
  },
};

function settleGuess(room) {
  const d = room.duo,
    right = (d.log.at(-1)?.guesses || []).filter((g) => g.ok).map((g) => g.id);
  if (!right.length && d.log.length < MAX_CLUES) {
    d.picks = {};
    return start(room, "clue");
  }
  const points = right.length ? MAX_CLUES + 1 - d.log.length : 0;
  if (points) [d.subject, ...right].forEach((id) => award(room, id, points));
  room.tally.total += MAX_CLUES;
  room.tally.hits += points;
  d.outcome = { word: d.word, right, points };
  room.go("reveal");
}
function settleWord(room) {
  const d = room.duo,
    entries = room.players.map((p) => ({
      id: p.id,
      text: d.picks[p.id] ?? null,
    })),
    texts = entries.map((entry) => entry.text).filter(Boolean),
    matched = texts.length === 2 && sameWord(...texts);
  d.log.push(entries);
  if (matched || d.log.length >= MAX_TRIES) {
    const points = matched ? MAX_TRIES + 1 - d.log.length : 0;
    if (points) entries.forEach((entry) => award(room, entry.id, points));
    room.tally.total++;
    if (matched) room.tally.hits++;
    d.outcome = { matched, points, word: matched ? texts[0] : null };
    return room.go("reveal");
  }
  d.past.push(...texts);
  if (texts.length === 2) d.pair = texts;
  d.picks = {};
  start(room, "word");
}
function settleSpot(room) {
  const d = room.duo,
    lie = d.items.findIndex((item) => item.lie),
    voters = Object.keys(d.picks),
    right = voters.filter((id) => d.picks[id] === lie),
    fooled = voters.length - right.length;
  right.forEach((id) => award(room, id, 1));
  award(room, d.subject, fooled);
  d.outcome = { lie, right, fooled };
  room.go("reveal");
}

export function advance(room) {
  const d = room.duo;
  switch (room.phase) {
    case "pick":
      d.outcome = settle[room.game](room);
      return room.go("reveal");
    case "clue":
      d.log.push({ clue: null, guesses: [] });
      return settleGuess(room);
    case "guess":
      return settleGuess(room);
    case "word":
      return settleWord(room);
    case "bluff":
      d.authors = shuffle(Object.keys(d.sets));
      d.turns = d.authors.length;
      return d.turns ? startTurn(room) : room.go("empty");
    case "spot":
      return settleSpot(room);
    case "reveal":
      if (d.turn < d.turns) {
        d.turn++;
        return startTurn(room);
      }
      return room.round < room.rounds ? room.begin() : room.go("final");
  }
}

/** What one player may see. Secrets stay on the server until the reveal. */
export function view(room, id) {
  const d = room.duo,
    { phase, game } = room;
  if (!d || phase === "final" || phase === "lobby") return null;
  const open = phase === "reveal",
    writing = phase === "bluff",
    waitingOn =
      writing || phase === "pick" || phase === "word"
        ? liveIds(room)
        : phase === "clue"
          ? [d.subject]
          : guessers(room),
    done = writing ? d.sets : d.picks,
    sent = Object.hasOwn(done, id);
  return {
    turn: d.turn,
    turns: d.turns,
    subject: d.subject ?? null,
    options: d.options ?? null,
    sent,
    mine: writing ? null : (d.picks[id] ?? null),
    ready: waitingOn.filter((x) => Object.hasOwn(done, x)).length,
    waiting: waitingOn.length,
    word: game === "clue" && (open || id === d.subject) ? d.word : null,
    pair: game === "meld" ? d.pair : null,
    log: (d.log || []).map((entry, i) =>
      phase === "guess" && i === d.log.length - 1
        ? { ...entry, guesses: entry.guesses.filter((g) => g.id === id) }
        : entry,
    ),
    items:
      game === "bluff" && (open || phase === "spot")
        ? d.items.map(({ text }) => text)
        : null,
    picks: open && game !== "clue" && game !== "meld" ? d.picks : null,
    outcome: open ? d.outcome : null,
  };
}
