import { Recap } from "./recap";
import { practice } from "./practice.mjs";
import React, { useState as use, useEffect as effect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Bot,
  Flame,
  ArrowLeft,
  LayoutGrid,
  Hash,
  Pencil,
  Play,
  Shuffle,
  Link2,
  Plus,
  Volume2,
  VolumeX,
  CircleHelp,
  Users,
  Check,
  Share2,
  Crown,
  LogOut,
  X,
  Trophy,
  Gamepad2,
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import QR from "qrcode";
import confetti from "canvas-confetti";
import "@fontsource-variable/nunito/index.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import { Art, Logo, Party, Face, cast } from "./art";
import { games, isSeries } from "./engine.mjs";
import "./style.css";
import { TruthDare } from "./TruthDare";
import { Duo, teamHeadline } from "./DuoMatch";
import { Hud, Scoreboard } from "./parts";
import { decks } from "./decks/index.mjs";
import { encodeSeen, loadSeen, markSeen } from "./seen.mjs";
const DEFAULT_GAME = "know";
const playerRange = ({ min, max }) =>
  min === max ? min + " players" : min + "–" + max + " players";
// Room codes use A-Z without I/O, plus 2-9, so they read unambiguously aloud.
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
  CODE_LENGTH = 5,
  cleanCode = (value = "") =>
    value
      .toUpperCase()
      .replace(/[^A-HJ-NP-Z2-9]/g, "")
      .slice(0, CODE_LENGTH);
const keys = Object.keys(games),
  params = new URLSearchParams(location.search),
  invited = cleanCode(params.get("room")?.trim()),
  invite = invited.length === CODE_LENGTH ? invited : "";
const codeGen = () =>
  Array.from(
    crypto.getRandomValues(new Uint8Array(CODE_LENGTH)),
    (v) => CODE_CHARS[v % CODE_CHARS.length],
  ).join("");
const save = localStorage,
  session = sessionStorage;
let sound = save.sound !== "off",
  audio;
function beep(f = 480, offset = 0, duration = 0.075, shape = "sine") {
  if (!sound) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    const osc = audio.createOscillator(),
      gain = audio.createGain(),
      start = audio.currentTime + offset;
    osc.type = shape;
    osc.frequency.value = f;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.023, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain).connect(audio.destination);
    osc.start(start);
    osc.stop(start + duration + 0.01);
  } catch {}
}
function jingle(phase) {
  const notes =
    {
      lobby: [392, 523],
      write: [523, 659, 784],
      read: [392, 440],
      vote: [659, 523, 659],
      results: [523, 784, 1047],
      final: [392, 523, 659, 784, 1047, 784, 1047],
      empty: [330, 262],
      pick: [523, 659, 784],
      clue: [523, 659],
      guess: [659, 784],
      word: [523, 659, 784],
      bluff: [523, 659, 784],
      spot: [659, 523, 659],
      reveal: [523, 784, 1047],
    }[phase] || [];
  notes.forEach((n, i) => beep(n, i * 0.075, 0.3, "sine"));
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled || b.getAttribute("aria-label") === "Mute") return;
  beep(b.classList.contains("yellow") ? 740 : 494);
  beep(b.classList.contains("yellow") ? 988 : 622, 0.036, 0.085, "triangle");
});
const deckGroups = [
  ["Great with two", (game) => game.min === 2],
  ["Three or more", (game) => game.min > 2],
];
function Deck({ pick, active, botsOnly }) {
  return deckGroups.map(([title, belongs]) => (
    <section key={title}>
      <h3 className="deckTitle">{title}</h3>
      <div className="deck">
        {keys
          .filter((k) => belongs(games[k]) && (!botsOnly || games[k].bots))
          .map((k, i) => (
            <button
              key={k}
              onClick={() => pick(k)}
              style={{ "--i": i }}
              className={"cover " + k + (k === active ? " selected" : "")}
            >
              <span className="boxart">
                <Art game={k} />
              </span>
              <div className="coverInfo">
                <div>
                  <h3>{games[k].name}</h3>
                  <small>{games[k].sub}</small>
                </div>
                <b>{active === k ? <Check /> : <ChevronRight />}</b>
              </div>
            </button>
          ))}
      </div>
    </section>
  ));
}
function Home({ open }) {
  return (
    <main className="home">
      <Party />
      <div className="startMenu">
        <h1>
          Let’s{" "}
          <span>
            play!
            <svg viewBox="0 0 190 16" aria-hidden="true">
              <path
                fill="#b99bfa"
                d="M3 11Q82 -8 185 7Q191 9 186 12Q101 6 5 16Q-1 16 3 11Z"
              />
            </svg>
          </span>
        </h1>
        <p>Party games for two, a crowd, or just you.</p>
        <div className="actions">
          <button className="yellow full" onClick={() => open("create")}>
            <span>
              <Plus />
            </span>
            Create room
            <ArrowRight />
          </button>
          <button className="secondary full" onClick={() => open("join")}>
            <span>
              <Hash />
            </span>
            Join with code
            <ChevronRight />
          </button>
          <button className="botButton full" onClick={() => open("bots")}>
            <span>
              <Bot />
            </span>
            Play with bots
            <ChevronRight />
          </button>
        </div>
        <div className="extras">
          <button className="browse" onClick={() => open("wheel")}>
            <span className="tinyWheel" aria-hidden="true" />
            Truth or Dare
          </button>
          <button className="browse" onClick={() => open("browse")}>
            <LayoutGrid size={17} />
            Browse games
          </button>
        </div>
      </div>
    </main>
  );
}
const sampleLabel = {
  sync: "Would you rather",
  never: "Never have I ever",
  clue: "Sample secret word",
  meld: "Sample starting pair",
  bluff: "Sample idea",
};
function Example({ game }) {
  const [i, I] = use(0),
    pack = games[game].prompts,
    text =
      game === "never"
        ? "…" + pack[i]
        : game === "meld"
          ? pack[i] + " + " + pack[(i + 7) % pack.length]
          : pack[i];
  return (
    <div className={"example " + game}>
      <div className="between">
        <small>{sampleLabel[game] || "Sample prompt"}</small>
        <button
          onClick={() => I((i + 1) % pack.length)}
          aria-label="Another prompt"
        >
          <Shuffle size={18} />
        </button>
      </div>
      <p>{text}</p>
    </div>
  );
}

function Modal({ close, children }) {
  let ref = useRef();
  effect(() => {
    let d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="pad">
        <button aria-label="Close" className="icon cross" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
function Profile({ join, enter, code, setCode, busy, game }) {
  const [expanded, E] = use(false),
    [name, N] = use(save.nick || ""),
    [a, A] = use(+save.avatar || 0);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim() || busy || (join && code.length !== CODE_LENGTH))
          return;
        save.nick = name.trim();
        save.avatar = a;
        enter(
          { name: name.trim(), avatar: a, create: !join, game },
          join ? code : codeGen(),
        );
      }}
    >
      <h2>{join ? "Join a room" : "Create a room"}</h2>
      <p>
        {join
          ? "Use the code your host shared."
          : "Starting with " +
            games[game].name +
            ". You can change it in the lobby."}
      </p>
      {join && (
        <label>
          Room code
          <input
            required
            placeholder="ABCDE"
            className="code"
            autoCapitalize="characters"
            spellCheck="false"
            value={code}
            onChange={(e) => setCode(cleanCode(e.target.value))}
            minLength={CODE_LENGTH}
            maxLength={CODE_LENGTH}
            autoComplete="off"
          />
        </label>
      )}
      <label>
        Nickname
        <input
          placeholder="Your name"
          required
          value={name}
          maxLength={16}
          onChange={(e) => N(e.target.value)}
        />
      </label>
      <button
        type="button"
        className="avatarPick"
        aria-expanded={expanded}
        onClick={() => E(!expanded)}
      >
        <Face i={a} />
        <span>Change avatar</span>
        <Pencil size={16} />
      </button>
      {expanded && (
        <div className="faces">
          {Array.from({ length: 16 }, (_, i) => (
            <button
              aria-label={cast[i]}
              aria-pressed={a === i}
              key={i}
              type="button"
              onClick={() => {
                A(i);
                E(false);
              }}
            >
              <Face i={i} />
            </button>
          ))}
        </div>
      )}
      <button
        className="yellow full"
        disabled={busy || !name.trim() || (join && code.length !== CODE_LENGTH)}
      >
        {busy ? "Connecting…" : join ? "Join room" : "Create room"}{" "}
        <ArrowRight />
      </button>
    </form>
  );
}
function Invite({ code, notify }) {
  const url = location.origin + location.pathname + "?room=" + code,
    [img, I] = use(""),
    [large, L] = use(false),
    [copied, C] = use(false),
    copyTimer = useRef();
  effect(() => {
    let live = true;
    QR.toDataURL(url, {
      margin: 3,
      width: 480,
      color: { dark: "#141024" },
    })
      .then((data) => live && I(data))
      .catch(
        () =>
          live &&
          notify?.("Could not draw the QR code. Share the link instead."),
      );
    return () => {
      live = false;
    };
  }, [url]);
  effect(() => () => clearTimeout(copyTimer.current), []);
  async function copy() {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(url);
      else {
        const input = document.createElement("textarea");
        input.value = url;
        input.readOnly = true;
        input.style.cssText = "position:fixed;left:-999px";
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        input.remove();
        if (!ok) throw Error();
      }
      C(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => C(false), 2400);
    } catch {
      prompt("Copy the room link", url);
    }
  }
  return (
    <div className="invite">
      <div>
        <small>Room code</small>
        <h2>{code}</h2>
        <div className="row">
          <button onClick={copy}>
            {copied ? <Check /> : <Link2 />}
            {copied ? "Copied" : "Copy link"}
          </button>
          {navigator.share && (
            <button
              aria-label="Share invite"
              onClick={() => navigator.share({ url }).catch(() => {})}
            >
              <Share2 />
            </button>
          )}
        </div>
      </div>
      <button
        className="qr"
        aria-label="Enlarge QR code"
        onClick={() => L(true)}
      >
        <img src={img || undefined} alt={"QR code to join room " + code} />
      </button>
      {large && (
        <Modal close={() => L(false)}>
          <h2>Scan to join</h2>
          <img
            className="bigqr"
            src={img || undefined}
            alt={"QR code to join room " + code}
          />
          <h2 className="roomcode">{code}</h2>
          <p>
            {location.protocol === "https:"
              ? "Works from anywhere, on any phone."
              : "Use the same Wi-Fi as the host."}
          </p>
        </Modal>
      )}
    </div>
  );
}
function Pack({ r, host, send }) {
  const adult = r.pack === "after";
  return (
    <div className="pack">
      {host ? (
        <div className="switchPack" role="group" aria-label="Question pack">
          <button aria-pressed={!adult} onClick={() => send("pack", "classic")}>
            Classic
          </button>
          <button aria-pressed={adult} onClick={() => send("pack", "after")}>
            <Flame size={16} />
            After Hours <span>18+</span>
          </button>
        </div>
      ) : (
        <b>{adult ? "After Hours · 18+" : "Classic questions"}</b>
      )}
      {adult && (
        <div className="consent">
          <p>
            Sex, desire and confessions. Everyone sees who said what at the end
            of each turn. Pass on any question and leave names out.
          </p>
          <label>
            <input
              type="checkbox"
              checked={r.opted}
              onChange={(e) => send("optIn", e.target.checked)}
            />
            I’m 18+ and want to play
          </label>
          {!r.practice && (
            <small>
              {r.ready
                ? "Everyone’s in."
                : "Everyone must opt in before the game starts."}
            </small>
          )}
        </div>
      )}
    </div>
  );
}
function Lobby({ r, send, host, code, notify, open }) {
  const n = r.players.filter((p) => p.online).length,
    g = r.game,
    { min, max } = games[g],
    short = min - n,
    fits = n >= min && n <= max;
  return (
    <>
      <div className="between roomHeading">
        <h2>{r.practice ? "Bot room" : "Game lobby"}</h2>
        <span>
          <i />
          {r.practice ? "Solo" : host ? "Hosting" : "Connected"}
        </span>
      </div>
      <div className="columns">
        <section className="guests">
          {r.practice ? (
            <p className="offline">
              Three bots play along with scripted answers and random votes.
            </p>
          ) : (
            <Invite code={code} notify={notify} />
          )}
          <div className="between roll">
            <h3>Players</h3>
            <b>
              {n} / {r.practice ? 4 : 20}
            </b>
          </div>
          <div className="players">
            {r.players.map((p) => (
              <div key={p.id} className={p.online ? "" : "away"}>
                <Face i={p.avatar} />
                <span>
                  {p.name}
                  {p.id === r.id && <em>you</em>}
                  {!p.online && <em>away</em>}
                </span>
                {p.id === r.host && <Crown size={17} className="hostCrown" />}
                {!p.online && host && (
                  <button
                    aria-label="Remove offline player"
                    onClick={() => send("remove", p.id)}
                  >
                    <X />
                  </button>
                )}
              </div>
            ))}
            {n < min && !r.practice && (
              <button
                className="inviteMore"
                onClick={() => document.querySelector(".qr")?.click()}
              >
                <Plus />
                Invite
              </button>
            )}
          </div>
        </section>
        <section className="settings">
          <button
            className={"choice " + g}
            onClick={() => open(host ? "games" : g)}
          >
            <Art game={g} />
            <div>
              <small>Playing</small>
              <h3>{games[g].name}</h3>
            </div>
            <span>
              {host ? "Change" : "Rules"}
              <ChevronRight />
            </span>
          </button>

          <Pack {...{ r, host, send }} />
          <div className="between rounds">
            <b>Rounds</b>
            <div className="row">
              {games[g].roundOptions.map((k) => (
                <button
                  key={k}
                  disabled={!host}
                  aria-pressed={r.rounds === k}
                  onClick={() => send("rounds", k)}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
          {host ? (
            <div className="start">
              <button
                className="yellow full"
                disabled={!fits || !r.ready}
                onClick={() => send("start")}
              >
                <Play size={18} fill="currentColor" />
                {short > 0
                  ? "Need " + short + " more player" + (short === 1 ? "" : "s")
                  : !fits
                    ? "Only for " + max + " players"
                    : !r.ready
                      ? "Waiting for opt-in"
                      : "Start game"}
              </button>
              {n > 1 && !fits && (
                <button className="pickAnother" onClick={() => open("games")}>
                  Pick a game for {n}
                </button>
              )}
            </div>
          ) : (
            <p className="waiting">Waiting for the host…</p>
          )}
        </section>
      </div>
    </>
  );
}
function Meter({ yes, total }) {
  const pct = total ? Math.round((yes / total) * 100) : 0;
  return (
    <div className="meter">
      <div className="between">
        <b>{yes} agree</b>
        <b>{total - yes} disagree</b>
      </div>
      <div className="bars">
        <span style={{ width: pct + "%" }} />
      </div>
    </div>
  );
}
function Match({ r, send, host }) {
  let {
    phase: s,
    game: g,
    players: ps,
    card,
    mine,
    choices,
    cast,
    needed,
    result,
    round,
    rounds,
  } = r;
  let [draft, D] = use(""),
    [choice, C] = use(null);
  const series = isSeries(g),
    who = g === "who",
    hot = g === "hot",
    final = s === "final",
    rank = [...ps].sort((a, b) => b.score - a.score),
    person = (id) =>
      ps.find((p) => p.id === id) || { name: "Someone", avatar: 0 };
  effect(() => {
    if (final && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      confetti({ particleCount: 46, spread: 90, origin: { y: 0.5 } });
  }, []);
  const next = (title) =>
    host ? (
      <button className="yellow full" onClick={() => send("next")}>
        {title}
        <ArrowRight />
      </button>
    ) : (
      <p>{r.until ? "Next up shortly…" : "Waiting for the host…"}</p>
    );
  let options = who
    ? ps.filter((p) => p.id !== r.id).map((p) => ({ ...p, text: p.name }))
    : hot
      ? [
          { id: "yes", text: "Agree" },
          { id: "no", text: "Disagree" },
        ]
      : choices;
  const hasBlank = r.prompt?.includes("___");
  const reveal = hasBlank && (s === "read" || (hot && s === "vote"));
  const team = final ? teamHeadline(r) : null;
  const leader = rank.filter((p) => p.score === rank[0].score);
  return (
    <>
      <Hud r={r} />
      {!final && s !== "empty" && (
        <div
          className={
            "prompt " + g + (s === "write" || reveal ? " writing" : " compact")
          }
        >
          <small>
            {s === "write"
              ? who
                ? "SHARE A TRUE ANSWER"
                : hot
                  ? "DIVIDE THE ROOM"
                  : g === "red"
                    ? "INVENT A DEALBREAKER"
                    : "MAKE THEM LAUGH"
              : series || s === "read"
                ? `ANSWER ${r.index + 1} / ${r.count}`
                : s === "vote"
                  ? "VOTE"
                  : "ROUND RESULTS"}
          </small>
          <h2>
            {r.prompt.split("___").map((piece, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span className="gap">{reveal ? card : "___"}</span>}
                {piece}
              </React.Fragment>
            ))}
          </h2>
        </div>
      )}
      {s === "write" &&
        (r.answered || r.passed ? (
          <div className="wait">
            <Check />
            <h2>{r.passed ? "You passed" : "Locked in!"}</h2>
            <p>
              {r.passed
                ? "You can still vote this round."
                : "Keep your answer secret."}
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send("write", draft);
            }}
          >
            <textarea
              aria-label="Your answer"
              autoComplete="off"
              placeholder={
                !hasBlank
                  ? "A quick, honest answer…"
                  : "Fill the blank. A word or two works!"
              }
              value={draft}
              maxLength={140}
              onChange={(e) => D(e.target.value)}
            />
            <small>{draft.length} / 140</small>
            <button disabled={!draft.trim()} className="yellow full">
              Lock it in <Check />
            </button>
            {r.pack === "after" && (
              <button
                className="plain pass"
                type="button"
                onClick={() => send("pass")}
              >
                Pass this question
              </button>
            )}
          </form>
        ))}
      {s === "write" && (
        <div className="progress">
          <progress value={r.count} max={ps.length} />
          <small>
            {r.done} / {ps.length} ready
          </small>
        </div>
      )}
      {card && !reveal && <h2 className="answer">{card}</h2>}
      {s === "read" && (
        <>
          <p>Read along. Vote after the last answer.</p>
          {next(r.index + 1 === r.count ? "Open voting" : "Next answer")}
        </>
      )}
      {s === "vote" && (
        <>
          {mine ? (
            <p>This one’s yours. Keep a straight face!</p>
          ) : r.vote ? (
            <h3>Vote locked in!</h3>
          ) : (
            <>
              <h3>
                {who
                  ? "Who wrote this?"
                  : hot
                    ? "What do you think?"
                    : g === "red"
                      ? "Biggest dealbreaker?"
                      : "Which is funniest?"}
              </h3>
              <div className={who ? "names" : hot ? "takes" : "ballot"}>
                {options.map((o, i) => (
                  <button
                    className={"option " + (o.id === choice ? "yellow" : "")}
                    key={o.id}
                    disabled={o.mine}
                    aria-pressed={o.id === choice}
                    onClick={() => C(o.id)}
                  >
                    {!series && (
                      <b className="letter">{String.fromCharCode(65 + i)}</b>
                    )}
                    {who && <Face i={o.avatar} />}
                    {hot && (o.id === "yes" ? <ThumbsUp /> : <ThumbsDown />)}
                    <span>{o.text}</span>
                    {o.mine ? (
                      <em>you</em>
                    ) : o.id === choice ? (
                      <Check />
                    ) : (
                      <i />
                    )}
                  </button>
                ))}
              </div>
              <div className="sticky">
                <button
                  className="yellow full"
                  disabled={!choice}
                  onClick={() => send("vote", choice)}
                >
                  Confirm vote <Check />
                </button>
              </div>
            </>
          )}
          <div className="progress">
            <progress value={cast} max={Math.max(1, cast, needed)} />
            <small>
              {cast} votes in · {needed} eligible
            </small>
          </div>
        </>
      )}
      {s === "empty" && (
        <>
          <h2>Too few answers</h2>
          {next("Try a new prompt")}
        </>
      )}
      {s === "results" && (
        <>
          <h3>
            {who
              ? result.rows[0].author === r.id
                ? "You wrote this"
                : r.vote === result.rows[0].author
                  ? "Correct! +1 point"
                  : "Author revealed"
              : hot
                ? "The verdict"
                : result.total
                  ? result.rows.filter(
                      (row) => row.points === result.rows[0].points,
                    ).length > 1
                    ? "It’s a tie!"
                    : "Round winner"
                  : "No votes this time"}
          </h3>
          {result.rows.map((o, i) => (
            <div
              key={o.id}
              className={
                "result " +
                (o.points && o.points === result.rows[0].points ? "yellow" : "")
              }
            >
              <div className="between">
                <b>
                  <Face i={person(o.author).avatar} />
                  {person(o.author).name}
                </b>
                <b>
                  {!series &&
                    o.points > 0 &&
                    o.points === result.rows[0].points && <Crown />}
                  {who
                    ? o.points + " guessed right"
                    : "+" + o.points + (o.points === 1 ? " pt" : " pts")}
                </b>
              </div>
              <h3>
                {hot && hasBlank ? r.prompt.split("___").join(o.text) : o.text}
              </h3>
              {hot && <Meter yes={result.yes} total={result.total} />}
            </div>
          ))}
          {!r.until && (
            <details className="standings">
              <summary>Standings</summary>
              <Scoreboard players={rank} me={r.id} />
            </details>
          )}
          {next(
            r.until
              ? "Next answer"
              : round === rounds
                ? "See winners"
                : "Next round",
          )}
        </>
      )}
      {final && (
        <>
          <div className={"victory " + g}>
            <div className="laurel">
              <Trophy size={50} />
            </div>
            <small>{team ? team.detail : "Final scores"}</small>
            <h2>
              {team
                ? team.title
                : rank[0].score === 0
                  ? "No points this time"
                  : leader.length > 3
                    ? "It's a " + leader.length + "-way tie!"
                    : leader.map((p) => p.name).join(" & ") +
                      (leader.length > 1 ? " tie!" : " wins!")}
            </h2>
          </div>
          <Recap r={r} rank={rank} Modal={Modal} />
          <Scoreboard players={rank} me={r.id} />
          {host ? (
            <button className="yellow full" onClick={() => send("lobby")}>
              Back to lobby <Gamepad2 />
            </button>
          ) : (
            <p>Waiting for the host…</p>
          )}
        </>
      )}
    </>
  );
}
function App() {
  const [wheel, setWheel] = use(false);
  function openHome(key) {
    if (key !== "wheel") return M(key);
    M("");
    setWheel(true);
    // A history entry lets the browser back button leave the wheel.
    history.pushState({ wheel: true }, "", location.pathname);
    window.scrollTo(0, 0);
  }
  function closeWheel() {
    if (history.state?.wheel) history.back();
    else setWheel(false);
    window.scrollTo(0, 0);
  }

  let [modal, M] = use(invite ? "join" : ""),
    [game, G] = use(DEFAULT_GAME),
    [code, K] = use(invite || ""),
    [r, R] = use(null),
    [busy, B] = use(false),
    [vol, V] = use(sound),
    [msg, T] = use(""),
    ws = useRef(null),
    timer = useRef(),
    retry = useRef(),
    last = useRef(null);
  function notify(m) {
    clearTimeout(timer.current);
    T(m);
    timer.current = setTimeout(() => T(""), 3600);
  }
  const demo = useRef(null);
  function solo(g) {
    demo.current = practice(g, (d) => {
      if (last.current !== d.serial) {
        scrollTo(0, 0);
        M("");
        last.current = d.serial;
        jingle(d.phase);
      }
      R(d);
    });
  }
  function reset() {
    demo.current = null;
    clearTimeout(retry.current);
    ws.current?.close();
    ws.current = null;
    last.current = null;
    delete session.room;
    R(null);
    M("");
    B(false);
    K("");
    history.replaceState(null, "", location.pathname);
  }
  function enter(info, c, attempt = 0) {
    clearTimeout(retry.current);
    B(true);
    K(c);
    const socket = new WebSocket(
      (location.protocol === "https:" ? "wss://" : "ws://") +
        (import.meta.env.VITE_ROOM_HOST || location.host) +
        "/ws/" +
        c,
    );
    ws.current = socket;
    let auth = info;
    const timeout = setTimeout(() => socket.close(), 9000);
    socket.onopen = () => socket.send(JSON.stringify(info));
    socket.onmessage = (e) => {
      if (ws.current !== socket) return;
      clearTimeout(timeout);
      let d = JSON.parse(e.data);
      if (d.error) {
        notify(d.error);
        if (d.fatal) {
          ws.current = null;
          B(false);
          if (info.token) {
            reset();
            K(c);
            M("join");
          }
        }
        return;
      }
      if (d.token) {
        auth = { token: d.token };
        session.room = JSON.stringify({ c, token: d.token });
        history.replaceState(null, "", location.pathname + "?room=" + c);
        return;
      }
      if (last.current !== d.serial) {
        M("");
        scrollTo(0, 0);
        jingle(d.phase);
        last.current = d.serial;
      }
      B(false);
      R(d);
      attempt = 0;
    };
    socket.onclose = (e) => {
      clearTimeout(timeout);
      if (ws.current !== socket) return;
      if (e.code === 4001 || e.code === 4002) {
        reset();
        notify(e.code === 4001 ? "Session opened elsewhere" : "Room expired");
        return;
      }
      if (auth.token) {
        B(true);
        retry.current = setTimeout(
          () => enter(auth, c, attempt + 1),
          Math.min(5000, 800 * (attempt + 1)),
        );
      } else {
        B(false);
        notify("Could not connect. Check your network.");
      }
    };
  }
  effect(() => {
    let prev = null;
    try {
      prev = JSON.parse(session.room || "null");
    } catch {
      delete session.room;
    }
    if (prev && invite === prev.c) enter({ token: prev.token }, prev.c);
  }, []);
  effect(() => {
    const onPop = () =>
      setWheel(history.state?.wheel === true && !ws.current && !demo.current);
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);
  // Logo: back to the home screen from anywhere. Live rooms confirm first.
  function goHome() {
    if (r && !r.practice) return M("leave");
    if (r || demo.current || busy) {
      if (demo.current) send("leave");
      reset();
    } else {
      M("");
      K("");
      history.replaceState(null, "", location.pathname);
    }
    if (wheel) closeWheel();
    window.scrollTo(0, 0);
  }
  const send = (type, value) => {
    if (demo.current) {
      try {
        demo.current(type, value);
      } catch (e) {
        notify(e.message);
      }
      return;
    }
    if (ws.current?.readyState === 1)
      ws.current.send(JSON.stringify({ type, value, serial: r.serial }));
  };
  const inLobby = r?.phase === "lobby",
    deckSize = r ? decks[r.pack][r.game].length : 0;
  // Tell the room which cards this phone has already played.
  effect(() => {
    if (inLobby)
      send("seen", {
        key: r.deckKey,
        bits: encodeSeen(loadSeen(r.deckKey, deckSize), deckSize),
      });
  }, [r?.id, r?.deckKey, inLobby]);
  effect(() => {
    if (r && !inLobby && r.q !== null) markSeen(r.deckKey, deckSize, r.q);
  }, [r?.deckKey, r?.q, inLobby]);
  const host = r && r.host === r.id,
    lobby = inLobby,
    playing = r && games[r.game].duo && r.duo,
    detail = games[modal];
  const close = () => {
    if (busy && !r) reset();
    else M("");
  };
  return (
    <>
      <header>
        <button
          type="button"
          className="brand"
          aria-label="Butterloop home"
          onClick={goHome}
        >
          <Logo />
          Butterloop
        </button>
        <div className="tools">
          <button
            className="icon"
            aria-label={vol ? "Mute" : "Sound on"}
            onClick={() => {
              sound = !sound;
              save.sound = sound ? "on" : "off";
              V(sound);
            }}
          >
            {vol ? <Volume2 /> : <VolumeX />}
          </button>
          <button
            className="help icon"
            aria-label="How to play"
            onClick={() => M(wheel ? "wheelHelp" : r ? r.game : "help")}
          >
            <CircleHelp />
          </button>
          {r && (
            <button
              className="icon"
              aria-label="Leave room"
              onClick={() => M("leave")}
            >
              <LogOut />
            </button>
          )}
        </div>
      </header>
      {wheel ? (
        <TruthDare exit={closeWheel} Modal={Modal} beep={beep} />
      ) : !r ? (
        <Home open={openHome} />
      ) : (
        <main
          className={
            "room " + r.game + " " + (lobby ? "lobby" : "match " + r.phase)
          }
        >
          {lobby ? (
            <Lobby {...{ r, send, host, code, notify }} open={M} />
          ) : playing ? (
            <Duo key={r.serial} {...{ r, send }} />
          ) : (
            <Match key={r.serial} {...{ r, send, host }} />
          )}
          {host && !lobby && r.phase !== "final" && (
            <button className="plain" onClick={() => M("end")}>
              End game
            </button>
          )}
        </main>
      )}
      {modal && (
        <Modal key={modal} close={close}>
          {modal === "wheelHelp" && (
            <>
              <h2>Truth or Dare</h2>
              <p>
                Tap Spin to get a truth or a dare. Say your answer out loud or
                do the challenge. Nothing gets recorded.
              </p>
              <p>
                Sharing this phone? Add names and spin to pick a person. They
                choose Truth or Dare. Everyone gets a turn before names repeat.
              </p>
              <p>
                You can skip any turn. Only use After Hours if everyone is 18+
                and wants to play.
              </p>
              <button className="full" onClick={close}>
                Got it
              </button>
            </>
          )}
          {modal === "help" && (
            <>
              <h2>How to play</h2>
              <p>Sharing one phone? Tap Truth or Dare on the home screen.</p>
              <ol>
                <li>
                  Create a room with a nickname, or pick Play with bots for a
                  solo game.
                </li>
                <li>
                  Share the room code or QR. Everyone joins on their own phone.
                  Two people is enough for six of the games.
                </li>
                <li>
                  Choose a game and pack. After Hours requires everyone to
                  confirm they’re 18+ and opt in.
                </li>
                <li>
                  Follow the prompts, vote and see who tops the scoreboard.
                  Switch games in the same lobby.
                </li>
              </ol>
              <button className="yellow full" onClick={() => M("create")}>
                Create room <ArrowRight />
              </button>
            </>
          )}
          {detail && (
            <>
              {!r && (
                <button className="back" onClick={() => M("browse")}>
                  <ArrowLeft size={16} />
                  All games
                </button>
              )}
              <div className={"preview " + modal}>
                <Art game={modal} />
              </div>
              <h2>{detail.name}</h2>
              <p className="meta">
                <Users size={18} /> {playerRange(detail)}
              </p>
              <p>{detail.hint}</p>
              {!r && <Example key={modal} game={modal} />}
              <button
                className="yellow full"
                onClick={() => {
                  if (r) close();
                  else {
                    G(modal);
                    M("create");
                  }
                }}
              >
                {r ? "Got it" : "Create room"} <ArrowRight />
              </button>
              {!r && detail.bots && (
                <button className="plain solo" onClick={() => solo(modal)}>
                  Play with bots
                </button>
              )}
            </>
          )}
          {modal === "bots" && (
            <>
              <h2>Play with bots</h2>
              <p>Choose a game, then pick Classic or After Hours (18+).</p>
              <Deck pick={solo} botsOnly />
            </>
          )}
          {modal === "browse" && (
            <>
              <h2>Games</h2>
              <p>Pick a game to host. Most also work solo with bots.</p>
              <Deck pick={M} />
              <button
                className="cover wheelCover"
                onClick={() => openHome("wheel")}
              >
                <span className="tinyWheel" aria-hidden="true" />
                <div className="coverInfo">
                  <div>
                    <h3>Truth or Dare</h3>
                    <small>Spin on one phone</small>
                  </div>
                  <b>
                    <ChevronRight />
                  </b>
                </div>
              </button>
            </>
          )}
          {modal === "games" && (
            <>
              <h2>Pick a game</h2>

              <Deck
                active={r?.game}
                botsOnly={r?.practice}
                pick={(k) => {
                  send("game", k);
                  close();
                }}
              />
            </>
          )}
          {["join", "create"].includes(modal) && (
            <Profile
              join={modal === "join"}
              {...{ enter, code, setCode: K, busy, game }}
            />
          )}
          {["end", "leave"].includes(modal) && (
            <>
              <h2>{modal === "end" ? "End this game?" : "Leave the room?"}</h2>
              <p>
                {modal === "end"
                  ? "Everyone goes back to the lobby. Scores reset."
                  : r.practice
                    ? "This ends your practice session."
                    : "You can join again in the lobby."}
              </p>
              <button
                className="yellow full"
                onClick={() => {
                  if (modal === "end") {
                    send("lobby");
                    M("");
                  } else {
                    send("leave");
                    reset();
                  }
                }}
              >
                Yes, {modal === "end" ? "end game" : "leave room"}
              </button>
            </>
          )}
          {msg && <aside role="status">{msg}</aside>}
        </Modal>
      )}
      {!modal && msg && <aside role="status">{msg}</aside>}
      {r && busy && (
        <aside>
          Reconnecting… <button onClick={reset}>Exit</button>
        </aside>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
