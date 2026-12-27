import React, { useState, useRef, useEffect } from "react";
import {
  Brain,
  Flag,
  Flame,
  Hand,
  HatGlasses,
  Lightbulb,
  Magnet,
  MessageCircleQuestion,
  PencilLine,
  UserRoundSearch,
} from "lucide-react";
export const cast = [
  "Sunny",
  "Mochi",
  "Pip",
  "Bean",
  "Miso",
  "Boo",
  "Blue",
  "Peach",
  "Kiwi",
  "Ducky",
  "Lulu",
  "Roma",
  "Bao",
  "Byte",
  "Daisy",
  "Biscuit",
];
export function Face({ i = 0 }) {
  return (
    <span
      className="portrait"
      aria-hidden="true"
      style={{
        clipPath:
          i === 14
            ? "inset(0 5% 0 0)"
            : i >= 4 && i <= 7
              ? "inset(5% 0 0 0)"
              : undefined,
        backgroundPosition:
          ((i % 4) * 100) / 3 + "% " + (Math.floor(i / 4) * 100) / 3 + "%",
      }}
    />
  );
}
export function Art({ game }) {
  const Mark = {
    fill: PencilLine,
    who: MessageCircleQuestion,
    hot: Flame,
    red: Flag,
    meld: Brain,
    know: UserRoundSearch,
    sync: Magnet,
    never: Hand,
    clue: Lightbulb,
    bluff: HatGlasses,
  }[game];
  return (
    <span className={"art " + game}>
      <Mark strokeWidth={2.35} size={24} />
    </span>
  );
}
export function Logo() {
  return (
    <svg
      width="43"
      height="42"
      viewBox="0 0 48 46"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="11"
        width="27"
        height="32"
        rx="8"
        transform="rotate(-15 2 11)"
        fill="#292630"
      />
      <g transform="rotate(11 29 23)">
        <rect
          x="13"
          y="4"
          width="32"
          height="37"
          rx="9"
          fill="#FFD54C"
          stroke="#fffcf6"
          strokeWidth="2"
        />
        <path
          d="M24 17v3m10 -3v3m-12 5c3 7 11 7 14 0"
          stroke="#25222b"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
const lines = [
  ["I saw your cards.", "No peeking!", "One more round?"],
  ["You deal!", "Let’s go!", "My turn!"],
  ["Best of three?", "I’m in!", "Pick a game!"],
];
export function Party() {
  const [quip, Q] = useState(null),
    seq = useRef([0, 0, 0]);
  useEffect(() => {
    if (quip) {
      const t = setTimeout(() => Q(null), 1850);
      return () => clearTimeout(t);
    }
  }, [quip]);
  return (
    <div className="friends">
      <svg
        className="flourish"
        viewBox="0 0 600 400"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M62 84l-24 -15M78 69L67 40M49 106l-23 -3"
          stroke="#a78be5"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M545 70Q546 95 569 96Q546 100 545 124Q541 100 520 96Q541 92 545 70Z"
          fill="#ffcc42"
        />
        <path
          d="M501 309q33 26 49 -4t33 -4"
          stroke="#ff99a8"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M70 294Q74 316 93 318Q74 320 70 342Q67 321 47 318Q68 315 70 294Z"
          fill="#80c9e6"
        />
      </svg>
      <img
        fetchPriority="high"
        src="./club.webp"
        alt="Three friends sharing a hand of cards"
      />
      {[1, 0, 2].map((key, i) => (
        <button
          className={"hello f" + i}
          aria-label={"Say hi to " + cast[key]}
          key={i}
          onClick={() => Q({ i, text: lines[i][seq.current[i]++ % 3] })}
        />
      ))}
      {quip && (
        <span role="status" className={"quip q" + quip.i} key={quip.text}>
          {quip.text}
        </span>
      )}
    </div>
  );
}
