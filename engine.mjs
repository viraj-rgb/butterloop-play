import { decks } from "./decks/index.mjs";
import * as duo from "./duo.mjs";
import { decodeSeen, drawCard } from "./seen.mjs";
import { check, clean, shuffle, uid } from "./util.mjs";
const group = { min: 3, max: 20, roundOptions: [1, 3, 5], bots: true };
const originals = {
  fill: {
    name: "Fill Me In",
    sub: "Finish the sentence",
    hint: "Write the funniest ending. Everyone reads the anonymous answers and picks a favourite. Each vote earns one point.",
    ...group,
    rounds: 3,
  },
  who: {
    name: "Who Said That?",
    sub: "Guess the author",
    hint: "Give a short, true answer. Guess who wrote each one before the timer runs out. One point per correct guess. Keep a straight face when yours comes up!",
    ...group,
    rounds: 1,
  },
  hot: {
    name: "Hot Takes",
    sub: "Split the room",
    hint: "Fill the blank to split the room. Everyone else votes agree or disagree. Earn one point for each pair of opposing votes. A perfect split scores highest.",
    ...group,
    rounds: 1,
  },
  red: {
    name: "Red Flag",
    sub: "Spot the dealbreaker",
    hint: "Invent a ridiculous dealbreaker. Read everyone’s anonymous red flags and vote for the worst one. One point per vote.",
    ...group,
    rounds: 3,
  },
};
const withDeck = ([key, game]) => [
  key,
  {
    ...game,
    duo: Object.hasOwn(duo.duoGames, key),
    prompts: decks.classic[key].map((card) => card.prompt),
  },
];
// Two-player games first: they are the ones any size of group can start.
export const games = Object.fromEntries(
  Object.entries({ ...duo.duoGames, ...originals }).map(withDeck),
);
export const isSeries = (g) => g === "hot" || g === "who";
export class Room {
  constructor() {
    this.players = [];
    this.phase = "lobby";
    this.game = "fill";
    this.rounds = 3;
    this.round = 0;
    this.until = 0;
    this.serial = 0;
    this.used = {};
    this.pack = "classic";
    this.optIns = [];
    this.passes = [];
    this.seen = {};
    this.cursor = 0;
    this.tally = { hits: 0, total: 0 };
  }
  get live() {
    return this.players.filter((p) => p.online);
  }
  get card() {
    return this.cards?.[this.index];
  }
  get series() {
    return isSeries(this.game);
  }
  get eligible() {
    return this.live.filter(
      (p) =>
        !this.series || this.phase !== "vote" || p.id !== this.card?.author,
    );
  }
  join({ name, avatar, token }) {
    let p = this.players.find((x) => x.token === token);
    if (!p) {
      check(!token, "Your seat expired. Join again.");
      check(
        this.phase === "lobby",
        "Game in progress. Join when the group returns to the lobby.",
      );
      check(this.players.length < 20, "This room is full.");
      name = clean(name, 16);
      check(
        !this.players.some((x) => x.name.toLowerCase() === name.toLowerCase()),
        "Nickname taken. Try another.",
      );
      p = {
        id: uid(),
        token: uid(),
        name,
        avatar:
          Number.isInteger(avatar) && avatar >= 0 && avatar < 16 ? avatar : 0,
        score: 0,
      };
      this.players.push(p);
    }
    p.gone = false;
    p.online = true;
    if (!this.live.some((x) => x.id === this.host)) this.host = p.id;
    return p;
  }
  drop(id, leave = false) {
    const p = this.players.find((x) => x.id === id);
    if (!p) return;
    p.online = false;
    if (leave) p.gone = true;
    if (this.host === id) this.host = this.live[0]?.id || null;
    if (leave && this.phase === "lobby")
      this.players = this.players.filter((x) => x !== p);
  }
  go(phase, sec = 0) {
    this.phase = phase;
    this.serial++;
    this.span = sec;
    this.until = sec ? Date.now() + sec * 1000 : 0;
  }
  get packKey() {
    return this.pack === "after" ? "after-" + this.game : this.game;
  }
  get ready() {
    return (
      this.pack !== "after" ||
      this.live.every((p) => this.optIns.includes(p.id))
    );
  }
  get done() {
    return this.cards.length + this.passes.length;
  }
  get deck() {
    return decks[this.pack][this.game];
  }
  draw() {
    const { index, used } = drawCard(
      this.deck.length,
      this.used[this.packKey],
      this.seen[this.packKey],
    );
    this.used[this.packKey] = used;
    this.q = index;
    this.prompt = this.deck[index].prompt;
    return this.deck[index];
  }
  // A phone reports the cards it has already played so the room can avoid them.
  remember(value) {
    const { key, bits } = value || {};
    if (key !== this.packKey || typeof bits !== "string" || bits.length > 400)
      return;
    this.seen[key] = [
      ...new Set([
        ...(this.seen[key] || []),
        ...decodeSeen(bits, this.deck.length),
      ]),
    ];
  }
  begin() {
    this.passes = [];
    this.round++;
    this.cards = [];
    this.index = 0;
    this.votes = {};
    this.result = null;
    if (games[this.game].duo) return duo.begin(this);
    this.draw();
    this.go("write", 60);
  }
  action(id, { type, value, serial }) {
    check(this.live.some((x) => x.id === id));
    if (type === "seen") return this.remember(value);
    // Two people tapping Next together should not see an error.
    if (type === "next" && serial !== this.serial) return;
    check(
      this.serial === serial && (!this.until || Date.now() < this.until),
      "That turn has ended.",
    );
    if (type === "optIn") {
      check(
        this.phase === "lobby" &&
          this.pack === "after" &&
          typeof value === "boolean",
      );
      this.optIns = this.optIns.filter((x) => x !== id);
      if (value) this.optIns.push(id);
      return;
    }
    if (duo.isDuoMove(type) && games[this.game].duo)
      return duo.act(this, id, type, value);
    if (type === "write" || type === "pass") {
      check(
        this.phase === "write" &&
          !this.cards.some((c) => c.author === id) &&
          !this.passes.includes(id),
      );
      if (type === "pass") this.passes.push(id);
      else this.cards.push({ id: uid(), author: id, text: clean(value, 140) });
      if (
        this.live.every(
          (p) =>
            this.cards.some((c) => c.author === p.id) ||
            this.passes.includes(p.id),
        )
      )
        this.advance();
      return;
    }
    if (type === "vote") {
      check(
        this.phase === "vote" &&
          this.eligible.some((x) => x.id === id) &&
          !this.votes[id],
      );
      check(
        this.game === "hot"
          ? ["yes", "no"].includes(value)
          : this.game === "who"
            ? this.players.some((p) => p.id === value && id !== value)
            : this.cards.some((c) => c.id === value && c.author !== id),
      );
      this.votes[id] = value;
      if (this.eligible.every((p) => this.votes[p.id])) this.advance();
      return;
    }
    if (type === "next" && this.phase === "reveal") {
      check(
        this.live.length >= games[this.game].min,
        "Waiting for the other player to reconnect.",
      );
      return this.advance();
    }
    check(this.host === id, "Only the host can do that.");
    if (type === "lobby") {
      this.players = this.players.filter((p) => !p.gone);
      this.passes = [];
      this.optIns = [];
      this.round = 0;
      this.cards = [];
      this.votes = {};
      this.result = null;
      this.prompt = null;
      this.duo = null;
      this.cursor = 0;
      this.tally = { hits: 0, total: 0 };
      this.players.forEach((p) => (p.score = 0));
      this.go("lobby");
      return;
    }
    if (this.phase === "lobby") {
      if (type === "pack") {
        check(value === "classic" || value === "after");
        if (value !== this.pack) {
          this.pack = value;
          this.optIns = [];
          this.go("lobby");
        }
        return;
      }
      if (type === "remove") {
        this.players = this.players.filter((p) => p.id !== value || p.online);
        return;
      }
      if (type === "game") {
        check(Object.hasOwn(games, value));
        this.game = value;
        this.rounds = games[value].rounds;
        return;
      }
      if (type === "rounds") {
        check(games[this.game].roundOptions.includes(value));
        this.rounds = value;
        return;
      }
      check(type === "start");
      const { min, max, name } = games[this.game];
      check(
        this.live.length >= min,
        "Get at least " + min + " players together.",
      );
      check(
        this.live.length <= max,
        name + " is for " + max + " players. Pick another game.",
      );
      check(this.ready, "Everyone must opt in to After Hours first.");
      this.players = this.live;
      this.begin();
      return;
    }
    check(type === "next" && ["results", "empty", "read"].includes(this.phase));
    this.advance();
  }
  advance() {
    if (games[this.game].duo && this.phase !== "empty")
      return duo.advance(this);
    if (this.phase === "write") {
      if (this.cards.length < (this.series ? 1 : 2)) return this.go("empty");
      shuffle(this.cards);
      return this.go(this.series ? "vote" : "read", this.series ? 15 : 5);
    }
    if (this.phase === "read") {
      if (this.index + 1 < this.cards.length) {
        this.index++;
        return this.go("read", 5);
      }
      return this.go("vote", Math.max(25, this.cards.length * 3));
    }
    if (this.phase === "vote") {
      let vs = Object.values(this.votes),
        yes = vs.filter((x) => x === "yes").length;
      const score = (id, n) =>
        (this.players.find((p) => p.id === id).score += n);
      let rows = (this.series ? [this.card] : this.cards)
        .map((c) => {
          let points = vs.filter((v) => v === c.id).length;
          if (this.game === "who") {
            points = vs.filter((v) => v === c.author).length;
            for (const [id, v] of Object.entries(this.votes))
              if (v === c.author) score(id, 1);
          } else {
            if (this.game === "hot") points = Math.min(yes, vs.length - yes);
            score(c.author, points);
          }
          return { ...c, points };
        })
        .sort((a, b) => b.points - a.points);
      this.result = { rows, yes, total: vs.length };
      return this.go(
        "results",
        this.series && this.index + 1 < this.cards.length ? 7 : 0,
      );
    }
    if (this.phase === "empty") {
      this.round--;
      return this.begin();
    }
    if (this.phase === "results") {
      if (this.series && this.index + 1 < this.cards.length) {
        this.index++;
        this.votes = {};
        return this.go("vote", 15);
      }
      if (this.round < this.rounds) return this.begin();
      this.go("final");
    }
  }
  view(id) {
    const {
      phase,
      host,
      players,
      game,
      rounds,
      round,
      serial,
      until,
      prompt,
      index,
      cards = [],
      votes = {},
    } = this;
    const show = phase === "read" || (phase === "vote" && this.series);
    return {
      phase,
      host,
      players: players.map(({ token, gone, ...p }) => p),
      game,
      rounds,
      round,
      serial,
      until,
      now: Date.now(),
      prompt,
      index,
      pack: this.pack,
      span: this.span || 0,
      deckKey: this.packKey,
      // The card number would give away a secret word, so hold it back until the reveal.
      q:
        game === "meld" || (game === "clue" && phase !== "reveal")
          ? null
          : (this.q ?? null),
      tally: this.tally,
      duo: games[game].duo ? duo.view(this, id) : null,
      ready: this.ready,
      opted: this.optIns.includes(id),
      passed: this.passes.includes(id),
      done: phase === "write" ? this.done : cards.length,
      count: phase === "write" ? this.done : cards.length,
      answered: cards.some((c) => c.author === id),
      card: show ? this.card.text : null,
      mine: show && this.card.author === id,
      choices:
        phase === "vote" && !this.series
          ? cards.map((c) => ({
              id: c.id,
              text: c.text,
              mine: c.author === id,
            }))
          : null,
      vote: votes[id],
      cast: Object.keys(votes).length,
      needed: this.eligible.length,
      result: phase === "results" ? this.result : null,
    };
  }
}
