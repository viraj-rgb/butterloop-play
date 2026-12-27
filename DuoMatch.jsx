import React, { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { Face } from "./art";
import { games } from "./engine.mjs";
import { MAX_CLUES, MAX_TRIES } from "./duo.mjs";
import { Hud, Scoreboard } from "./parts";
import "./duo.css";

const letter = (i) => String.fromCharCode(65 + i);
const plural = (n, word) => n + " " + word + (n === 1 ? "" : "s");

function Prompt({ r, label, children }) {
  return (
    <div className={"prompt writing " + r.game}>
      <small>{label}</small>
      <h2>{children}</h2>
    </div>
  );
}
function Waiting({ title = "Locked in!", children }) {
  return (
    <div className="wait">
      <Check />
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}
function WordForm({ label, placeholder, max, button, submit }) {
  const [draft, setDraft] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (draft.trim()) submit(draft.trim());
      }}
    >
      <input
        aria-label={label}
        placeholder={placeholder}
        value={draft}
        maxLength={max}
        autoComplete="off"
        autoFocus
        onChange={(e) => setDraft(e.target.value)}
      />
      <button className="yellow full" disabled={!draft.trim()}>
        {button} <ArrowRight />
      </button>
    </form>
  );
}
function Pass({ r, send }) {
  return r.pack === "after" ? (
    <button className="plain pass" onClick={() => send("pass")}>
      Pass this question
    </button>
  ) : null;
}
function People({ ids, find }) {
  return (
    <span className="people">
      {ids.map((id) => (
        <span key={id}>
          <Face i={find(id).avatar} />
          {find(id).name}
        </span>
      ))}
    </span>
  );
}

function Pick({ r, send, find, others }) {
  const d = r.duo,
    mine = d.subject === r.id,
    [did, setDid] = useState(null);
  const label = {
    know: mine
      ? "ANSWER FOR YOURSELF"
      : "WHAT WOULD " + find(d.subject).name.toUpperCase() + " SAY?",
    sync: "WOULD YOU RATHER",
    never: "NEVER HAVE I EVER",
  }[r.game];
  const title =
    r.game === "sync"
      ? "Pick a side"
      : r.game === "never"
        ? "…" + r.prompt
        : r.prompt;
  if (d.sent)
    return (
      <>
        <Prompt r={r} label={label}>
          {title}
        </Prompt>
        <Waiting title={d.mine === null ? "You passed" : undefined}>
          {others.length === 1
            ? "Waiting for " + others[0].name + "."
            : "Waiting for the others."}
        </Waiting>
      </>
    );
  return (
    <>
      <Prompt r={r} label={label}>
        {title}
      </Prompt>
      {r.game === "never" ? (
        <NeverPick {...{ did, setDid, others, send }} />
      ) : (
        <div className={r.game === "sync" ? "sides" : "ballot"}>
          {d.options.map((text, i) => (
            <button
              className="option"
              key={text}
              onClick={() => send("pick", i)}
            >
              {r.game === "know" && <b className="letter">{letter(i)}</b>}
              <span>{text}</span>
            </button>
          ))}
        </div>
      )}
      <Pass {...{ r, send }} />
    </>
  );
}
function NeverPick({ did, setDid, others, send }) {
  const pair = others.length === 1;
  return (
    <>
      <h3 className="ask">You?</h3>
      <div className="takes">
        {[true, false].map((value) => (
          <button
            key={String(value)}
            className="option"
            aria-pressed={did === value}
            onClick={() => setDid(value)}
          >
            {value ? "I have" : "Never"}
          </button>
        ))}
      </div>
      {did !== null && (
        <>
          <h3 className="ask">
            {pair
              ? "And " + others[0].name + "?"
              : "How many of the others have?"}
          </h3>
          <div className={pair ? "takes" : "counts"}>
            {(pair ? [1, 0] : [...Array(others.length + 1).keys()]).map((n) => (
              <button
                key={n}
                className="option"
                onClick={() => send("pick", { did, guess: n })}
              >
                {pair ? (n ? "They have" : "Never") : n}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}

function ClueLog({ log, find }) {
  return (
    <ol className="clueLog">
      {log.map((entry, i) => (
        <li key={i}>
          <b>{entry.clue || "No clue in time"}</b>
          {entry.guesses.map((g) => (
            <span key={g.id} className={g.ok ? "ok" : "miss"}>
              {g.ok ? <Check size={15} /> : <X size={15} />}
              {find(g.id).name}: {g.text}
            </span>
          ))}
        </li>
      ))}
    </ol>
  );
}
function Clue({ r, send, find }) {
  const d = r.duo,
    giver = d.subject === r.id,
    cluing = r.phase === "clue",
    number = cluing ? d.log.length + 1 : d.log.length,
    current = d.log.at(-1);
  return (
    <>
      <Prompt r={r} label={`CLUE ${number} / ${MAX_CLUES}`}>
        {giver
          ? d.word
          : cluing
            ? find(d.subject).name + " is picking a clue"
            : current.clue}
      </Prompt>
      {giver && cluing && (
        <>
          <p>Only you can see the word. Give one word that points to it.</p>
          <WordForm
            label="Your clue"
            placeholder="One word"
            max={24}
            button="Send clue"
            submit={(text) => send("clue", text)}
          />
        </>
      )}
      {giver && !cluing && (
        <Waiting title={"“" + current.clue + "”"}>
          They’re guessing now.
        </Waiting>
      )}
      {!giver &&
        !cluing &&
        (d.sent ? (
          <Waiting>Waiting for the other guesses.</Waiting>
        ) : (
          <WordForm
            label="Your guess"
            placeholder="What’s the word?"
            max={40}
            button="Guess"
            submit={(text) => send("guess", text)}
          />
        ))}
      {!giver && cluing && <p>One word is on its way. Get ready to guess.</p>}
      {d.log.length > 0 && <ClueLog log={d.log} find={find} />}
    </>
  );
}

function Path({ log, find }) {
  return (
    <ol className="path">
      {log.map((entries, i) => (
        <li key={i}>
          {entries.map((entry) => (
            <span key={entry.id}>
              <Face i={find(entry.id).avatar} />
              {entry.text || "—"}
            </span>
          ))}
        </li>
      ))}
    </ol>
  );
}
function Meld({ r, send, find, others }) {
  const d = r.duo;
  return (
    <>
      <Prompt r={r} label={`TRY ${d.log.length + 1} / ${MAX_TRIES}`}>
        <span className="pair">
          <span>{d.pair[0]}</span>
          <i>+</i>
          <span>{d.pair[1]}</span>
        </span>
      </Prompt>
      {d.sent ? (
        <Waiting title={"“" + d.mine + "”"}>
          Waiting for {others[0]?.name || "the other player"}.
        </Waiting>
      ) : (
        <>
          <p>
            What one word connects these? Try to think like {others[0]?.name}.
          </p>
          <WordForm
            label="Your word"
            placeholder="One word they’d also pick"
            max={30}
            button="Lock it in"
            submit={(text) => send("word", text)}
          />
        </>
      )}
      {d.log.length > 0 && <Path log={d.log} find={find} />}
    </>
  );
}

function BluffForm({ r, send }) {
  const [draft, setDraft] = useState(["", "", ""]);
  const fields = ["Something true", "Another true thing", "Your lie"];
  if (r.duo.sent) return <Waiting>The others are still writing.</Waiting>;
  return (
    <form
      className="bluffForm"
      onSubmit={(e) => {
        e.preventDefault();
        send("bluff", { truths: draft.slice(0, 2), lie: draft[2] });
      }}
    >
      {fields.map((label, i) => (
        <label key={label} className={i === 2 ? "lie" : ""}>
          {label}
          <input
            value={draft[i]}
            maxLength={100}
            autoComplete="off"
            onChange={(e) =>
              setDraft(draft.map((old, k) => (k === i ? e.target.value : old)))
            }
          />
        </label>
      ))}
      <button
        className="yellow full"
        disabled={draft.some((text) => !text.trim())}
      >
        Lock it in <Check />
      </button>
    </form>
  );
}
function Spot({ r, send, find }) {
  const d = r.duo,
    mine = d.subject === r.id;
  return (
    <>
      <Prompt r={r} label="TWO TRUTHS, ONE LIE">
        {mine
          ? "Keep a straight face"
          : "Which one is " + find(d.subject).name + " making up?"}
      </Prompt>
      {mine || d.sent ? (
        <Waiting title={mine ? "They’re looking for your lie" : undefined}>
          {mine ? "Give nothing away." : "Waiting for the others."}
        </Waiting>
      ) : (
        <div className="ballot">
          {d.items.map((text, i) => (
            <button
              key={text}
              className="option"
              onClick={() => send("pick", i)}
            >
              <b className="letter">{letter(i)}</b>
              <span>{text}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function verdict(r, find) {
  const { duo: d, id } = r,
    o = d.outcome,
    right = o.right?.includes(id),
    mine = d.subject === id,
    pair = r.players.length === 2;
  if (o.skipped) return "Skipped. On to the next one.";
  switch (r.game) {
    case "know":
      if (!mine) return right ? "Correct! +1 point" : "Nope!";
      if (!o.right.length) return pair ? "They had no idea!" : "Nobody knew!";
      return pair
        ? "They know you!"
        : plural(o.right.length, "player") + " knew";
    case "sync":
      return o.matched ? "Same brain!" : pair ? "Split!" : "The room is split";
    case "never":
      return right ? "Good read! +1 point" : "You misjudged that one";
    case "clue":
      return o.points
        ? "Cracked it! +" + plural(o.points, "point")
        : "Out of clues";
    case "meld":
      return o.matched
        ? "Mind meld! +" + plural(o.points, "point")
        : "So close. No meld this time";
    case "bluff":
      if (mine)
        return o.fooled
          ? "You fooled " + plural(o.fooled, "player") + "!"
          : "They saw right through you";
      return right
        ? "You caught the lie! +1 point"
        : find(d.subject).name + " got you!";
  }
}
function Marked({ texts, answer, picks, subject, find }) {
  return (
    <div className="ballot">
      {texts.map((text, i) => (
        <div
          className={"option static" + (i === answer ? " hit" : "")}
          key={text}
        >
          <b className="letter">{letter(i)}</b>
          <span>{text}</span>
          <People
            ids={Object.keys(picks).filter(
              (id) => id !== subject && picks[id] === i,
            )}
            find={find}
          />
        </div>
      ))}
    </div>
  );
}
function Groups({ groups, find }) {
  return (
    <div className="sides">
      {groups.map(([title, ids]) => (
        <div
          className={"option static" + (ids.length ? " hit" : "")}
          key={title}
        >
          <span>{title}</span>
          <People ids={ids} find={find} />
        </div>
      ))}
    </div>
  );
}
function Reveal({ r, find }) {
  const d = r.duo,
    o = d.outcome,
    label = {
      know: find(d.subject).name.toUpperCase() + "’S ANSWER",
      sync: "WOULD YOU RATHER",
      never: "NEVER HAVE I EVER",
      clue: "THE WORD WAS",
      meld: o.matched ? "YOU BOTH SAID" : "YOU ENDED ON",
      bluff: find(d.subject).name.toUpperCase() + "’S LIE",
    }[r.game],
    title = {
      know: r.prompt,
      sync: "The verdict",
      never: "…" + r.prompt,
      clue: o.word,
      meld: o.matched ? o.word : d.pair?.join(" + "),
      bluff: d.items?.[o.lie],
    }[r.game];
  return (
    <>
      <h3>{verdict(r, find)}</h3>
      <Prompt r={r} label={label}>
        {title}
      </Prompt>
      {!o.skipped && r.game === "know" && (
        <Marked
          texts={d.options}
          answer={o.answer}
          {...{ picks: d.picks, subject: d.subject, find }}
        />
      )}
      {r.game === "bluff" && (
        <Marked
          texts={d.items}
          answer={o.lie}
          {...{ picks: d.picks, subject: d.subject, find }}
        />
      )}
      {!o.skipped && r.game === "sync" && (
        <Groups
          groups={d.options.map((text, i) => [text, o.sides[i]])}
          find={find}
        />
      )}
      {!o.skipped && r.game === "never" && (
        <Groups
          groups={[
            ["Guilty", o.did],
            ["Never", o.not],
          ]}
          find={find}
        />
      )}
      {r.game === "clue" && <ClueLog log={d.log} find={find} />}
      {r.game === "meld" && <Path log={d.log} find={find} />}
      {r.game === "sync" && r.players.length === 2 && r.tally.total > 0 && (
        <p>
          In sync on {r.tally.hits} of {r.tally.total} so far.
        </p>
      )}
    </>
  );
}

export function Duo({ r, send }) {
  const d = r.duo,
    find = (id) =>
      r.players.find((p) => p.id === id) || { name: "Someone", avatar: 0 },
    others = r.players.filter((p) => p.id !== r.id),
    shared = { r, send, find, others };
  const Screen = {
    pick: Pick,
    clue: Clue,
    guess: Clue,
    word: Meld,
    spot: Spot,
    reveal: Reveal,
  }[r.phase];
  const last = d.turn === d.turns && r.round === r.rounds;
  return (
    <>
      <Hud r={r} />
      {r.phase === "bluff" ? (
        <>
          <Prompt r={r} label="AN IDEA, IF YOU WANT ONE">
            {r.prompt}
          </Prompt>
          <BluffForm {...shared} />
        </>
      ) : (
        <Screen {...shared} />
      )}
      {r.phase !== "reveal" && d.waiting > 1 && (
        <div className="progress">
          <progress value={d.ready} max={d.waiting} />
          <small>
            {d.ready} / {d.waiting} ready
          </small>
        </div>
      )}
      {r.phase === "reveal" && (
        <div className="nextTurn">
          <button className="yellow full" onClick={() => send("next")}>
            {last ? "See final scores" : "Next"}
            <ArrowRight />
          </button>
          <details className="standings">
            <summary>Standings</summary>
            <Scoreboard
              players={[...r.players].sort((a, b) => b.score - a.score)}
              me={r.id}
            />
          </details>
        </div>
      )}
    </>
  );
}

/** Final headline for games two people play as a team. Null means show a winner. */
export function teamHeadline(r) {
  const { hits, total } = r.tally;
  if (!games[r.game].team || r.players.length !== 2 || !total) return null;
  const share = hits / total,
    title =
      share >= 0.8
        ? "Practically one brain"
        : share >= 0.5
          ? "A very good pair"
          : share >= 0.25
            ? "Getting there"
            : "Opposites attract";
  const detail = {
    sync: `In sync on ${hits} of ${total}`,
    clue: `${hits} of ${total} possible points`,
    meld: `${hits} of ${total} minds melded`,
  }[r.game];
  return { title, detail };
}
