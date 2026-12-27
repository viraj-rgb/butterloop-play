import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Flame,
  Plus,
  RotateCw,
  Users,
  X,
  Heart,
  Zap,
  Shuffle,
} from "lucide-react";
import { colors, landing, nextTopic, drawChoice } from "./wheel.mjs";
import "./wheel.css";

const solo = [
  "Truth",
  "Dare",
  "Truth",
  "Dare",
  "Truth",
  "Dare",
  "Truth",
  "Dare",
];
const anglePoint = (a, r) => [
  180 + r * Math.sin((a * Math.PI) / 180),
  180 - r * Math.cos((a * Math.PI) / 180),
];
function Spinner({ labels, group, turn, busy, spin, disabled }) {
  const step = 360 / labels.length;
  return (
    <button
      className="spinner"
      aria-label="Spin the wheel"
      onClick={spin}
      disabled={busy || disabled}
    >
      <svg
        viewBox="0 0 360 360"
        className="disc"
        style={{ transform: "rotate(" + turn + "deg)" }}
        aria-hidden="true"
      >
        {labels.map((name, i) => {
          const angle = i * step;
          const long = group && labels.length > 8;
          const width = long ? 91 : 99;
          const size = group
            ? Math.min(
                labels.length > 15 ? 15 : 18,
                Math.max(11, (1.68 * width) / Math.max(1, name.length)),
              )
            : 20;
          const start = anglePoint(-step / 2, 177),
            end = anglePoint(step / 2, 177);
          return (
            <g key={i} transform={"rotate(" + angle + " 180 180)"}>
              <path
                d={
                  "M180 180L" +
                  start.join(" ") +
                  " A177 177 0 0 1 " +
                  end.join(" ") +
                  "Z"
                }
                fill={colors[i % colors.length]}
                stroke="#fffdf7"
                strokeWidth="2.5"
              />
              <circle cx="180" cy="18" r="4" fill="#fff" opacity=".86" />
              <text
                transform={
                  "translate(180 72) rotate(" +
                  (group ? (angle > 180 ? 90 : -90) : 0) +
                  ")"
                }
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={size}
                fontWeight="900"
                fill="#302838"
                lengthAdjust="spacingAndGlyphs"
                textLength={
                  name.length * size * 0.64 > width ? width : undefined
                }
              >
                {name}
              </text>
            </g>
          );
        })}
      </svg>
      <svg className="needle" viewBox="0 0 38 42" aria-hidden="true">
        <path
          d="M4 11Q2 4 10 4H28Q36 4 34 11L23 36Q19 44 15 36Z"
          fill="#2d253d"
          stroke="white"
          strokeWidth="3"
        />
        <circle cx="19" cy="13" r="4" fill="#ffd543" />
      </svg>
      <span className="hub">
        <RotateCw size={21} />
        {busy ? "…" : "Spin"}
      </span>
    </button>
  );
}

function Roster({ names, apply, close }) {
  const [list, set] = useState(names),
    [draft, input] = useState(""),
    [error, warn] = useState("");
  const field = useRef();
  function add(e) {
    e.preventDefault();
    const name = draft.trim();
    if (!name) return;
    if (list.some((p) => p.toLowerCase() === name.toLowerCase()))
      return warn("Try a different nickname.");
    set([...list, name]);
    input("");
    warn("");
    field.current?.focus();
  }
  return (
    <>
      <h2>Who’s playing?</h2>
      <p>Add 2–20 names. Everyone shares this phone.</p>
      <form className="addName" onSubmit={add}>
        <input
          ref={field}
          placeholder="Nickname"
          aria-label="Nickname"
          value={draft}
          onChange={(e) => {
            input(e.target.value);
            warn("");
          }}
          maxLength={14}
          autoComplete="off"
          disabled={list.length === 20}
        />
        <button
          aria-label="Add player"
          disabled={!draft.trim() || list.length >= 20}
        >
          <Plus />
        </button>
      </form>
      {error && <p role="alert">{error}</p>}
      <div className="roster">
        {list.map((name, i) => (
          <button
            key={name}
            aria-label={"Remove " + name}
            style={{ background: colors[i % colors.length] }}
            onClick={() => {
              set(list.filter((x) => x !== name));
              warn("");
            }}
          >
            {name}
            <X size={15} />
          </button>
        ))}
      </div>
      <button
        className="full"
        disabled={list.length < 2 || !!draft.trim()}
        onClick={() => apply(list)}
      >
        Use {list.length} names <ArrowRight />
      </button>
      {draft.trim() && <small>Tap + to add this nickname.</small>}
      <button
        className="plain"
        onClick={() => (names.length ? apply([]) : close())}
      >
        {names.length ? "Switch to solo" : "Keep playing solo"}
      </button>
    </>
  );
}
export function TruthDare({ exit, Modal, beep }) {
  const [names, N] = useState([]),
    [edit, E] = useState(false),
    [pack, P] = useState("classic"),
    [ok, O] = useState(false);
  const [turn, T] = useState(0),
    [busy, B] = useState(false),
    [chosen, C] = useState(null),
    [card, K] = useState(null);
  const remaining = useRef([]),
    last = useRef(-1),
    timers = useRef([]);
  const group = names.length > 1,
    labels = group ? names : solo,
    adult = pack === "after",
    locked = adult && !ok;
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  function apply(list) {
    E(false);
    if (JSON.stringify(list) === JSON.stringify(names)) return;
    N(list);
    last.current = -1;
    remaining.current = [];
    T(0);
    O(false);
  }
  function selectPack(next) {
    if (pack === next) return;
    P(next);
    O(false);
  }
  function draw(type) {
    K({ type, text: nextTopic(pack, type, group) });
  }
  function close() {
    C(null);
    K(null);
  }
  function spin() {
    if (locked || busy) return;
    const ids = labels.map((_, i) => i);
    if (!remaining.current.length) remaining.current = ids;
    const idx = group
      ? drawChoice(remaining.current, last.current)
      : drawChoice(ids, -1);
    remaining.current = remaining.current.filter((i) => i !== idx);
    last.current = idx;
    B(true);
    T(landing(turn, idx, labels.length));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    timers.current = [];
    if (!reduced)
      for (let i = 0; i < 17; i++)
        timers.current.push(
          setTimeout(() => beep(385 + i * 12, 0, 0.055), i * 55 + i * i * 5),
        );
    timers.current.push(
      setTimeout(
        () => {
          B(false);
          C(idx);
          if (!group) draw(labels[idx].toLowerCase());
          beep(659, 0, 0.2);
          beep(880, 0.1, 0.2);
        },
        reduced ? 100 : 2920,
      ),
    );
  }
  return (
    <main className="wheelPage">
      <div className="between wheelNav">
        <button onClick={exit}>
          <ArrowLeft size={18} />
          Home
        </button>
        <button onClick={() => E(true)} disabled={busy}>
          <Users size={18} />
          {group ? names.length + " names" : "Add names"}
        </button>
      </div>
      <h1>Truth or Dare</h1>
      <p>
        {group
          ? "One phone. Everyone gets a turn."
          : "Spin solo or add friends on this phone."}
      </p>
      <Spinner
        key={JSON.stringify(names)}
        labels={labels}
        group={group}
        turn={turn}
        busy={busy}
        spin={spin}
        disabled={locked}
      />
      <div className="switchPack" role="group" aria-label="Question pack">
        <button
          disabled={busy}
          aria-pressed={!adult}
          onClick={() => selectPack("classic")}
        >
          Classic
        </button>
        <button
          disabled={busy}
          aria-pressed={adult}
          onClick={() => selectPack("after")}
        >
          <Flame size={16} />
          After Hours <span>18+</span>
        </button>
      </div>
      {adult && (
        <div className="consent">
          <label>
            <input
              type="checkbox"
              disabled={busy}
              checked={ok}
              onChange={(e) => O(e.target.checked)}
            />
            {group
              ? "Everyone is 18+ and wants to play"
              : "I’m 18+ and want to play"}
          </label>
        </div>
      )}
      <small>
        {locked ? "Opt in to unlock the wheel." : "You can skip any turn."}
      </small>
      {edit && (
        <Modal close={() => E(false)}>
          <Roster names={names} apply={apply} close={() => E(false)} />
        </Modal>
      )}
      {chosen !== null && (
        <Modal close={close}>
          <div className="challenge" aria-live="polite">
            {!card ? (
              <>
                <small>Pass the phone to</small>
                <h2>{names[chosen]}</h2>
                <p>Truth or dare?</p>
                <div className="tdActions">
                  <button onClick={() => draw("truth")}>
                    <Heart />
                    Truth
                  </button>
                  <button onClick={() => draw("dare")}>
                    <Zap />
                    Dare
                  </button>
                </div>
              </>
            ) : (
              <>
                <span className={card.type}>
                  {card.type === "truth" ? <Heart /> : <Zap />}
                  {card.type === "truth" ? "Truth" : "Dare"}
                </span>
                {group && <b>{names[chosen]}</b>}
                <h3 key={card.text}>{card.text}</h3>
                <button className="full" onClick={close}>
                  {group ? "Next turn" : "Back to wheel"}
                  <ArrowRight />
                </button>
                <button className="plain" onClick={() => draw(card.type)}>
                  <Shuffle size={16} />
                  Another {card.type}
                </button>
              </>
            )}
            <button className="skip" onClick={close}>
              Skip turn
            </button>
          </div>
        </Modal>
      )}
    </main>
  );
}
