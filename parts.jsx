import React, { useEffect, useState } from "react";
import { Crown } from "lucide-react";
import { Art, Face } from "./art";
import { games } from "./engine.mjs";

export function Scoreboard({ players, me }) {
  const top = players[0].score;
  return (
    <div className="scores">
      {players.map((p) => (
        <div className={"score " + (p.id === me ? "me" : "")} key={p.id}>
          <span>
            {top && p.score === top ? (
              <Crown size={17} className="hostCrown" />
            ) : (
              "#" + (players.findIndex((x) => x.score === p.score) + 1)
            )}
          </span>
          <Face i={p.avatar} />
          <b>
            {p.name}
            {p.id === me && <em>you</em>}
          </b>
          <strong>
            {p.score} {p.score === 1 ? "pt" : "pts"}
          </strong>
        </div>
      ))}
    </div>
  );
}
export function Countdown({ r }) {
  const [left, setLeft] = useState(Math.ceil((r.until - r.now) / 1000));
  useEffect(() => {
    if (!r.until) return;
    const end = Date.now() + r.until - r.now,
      update = () => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
    update();
    const timer = setInterval(update, 200);
    return () => clearInterval(timer);
  }, [r.until, r.now]);
  const max = r.span || 60;
  return r.until ? (
    <b className={left <= 5 ? "clock urgent" : "clock"}>
      <svg width="21" height="21" viewBox="0 0 22 22" aria-hidden="true">
        <circle
          cx="11"
          cy="11"
          r="8"
          fill="none"
          stroke="#e6e4dd"
          strokeWidth="3"
        />
        <circle
          cx="11"
          cy="11"
          r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          pathLength="100"
          strokeDasharray={Math.min(100, (100 * left) / max) + " 100"}
          transform="rotate(-90 11 11)"
        />
      </svg>
      {left}s
    </b>
  ) : null;
}
export function Hud({ r }) {
  return (
    <div className="between hud">
      <b className="gameName">
        <Art game={r.game} />
        {games[r.game].name}
      </b>
      <small className="roundTitle">
        {r.phase === "final" ? "FINAL" : `ROUND ${r.round} / ${r.rounds}`}
      </small>
      <Countdown r={r} />
    </div>
  );
}
