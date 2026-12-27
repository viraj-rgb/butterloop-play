import React, { useState } from "react";
import { Download, Image as ImageIcon } from "lucide-react";
import { games } from "./engine.mjs";

async function loadImage(path) {
  const img = new Image();
  img.src = "./" + path + ".webp";
  await img.decode();
  return img;
}
async function draw(r, rank) {
  const [club, faces] = await Promise.all([
    loadImage("club"),
    loadImage("buddies"),
    document.fonts.ready,
  ]);
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1350;
  const ctx = c.getContext("2d");
  const cream = "#292631",
    gold = "#302d28",
    mint = "#504454",
    muted = "#64616a";
  function rect(x, y, w, h, fill, radius = 0) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    if (radius && ctx.roundRect) ctx.roundRect(x, y, w, h, radius);
    else ctx.rect(x, y, w, h);
    ctx.fill();
  }
  function text(
    value,
    x,
    y,
    size,
    color,
    align = "left",
    maxWidth = 960,
    pixel = false,
  ) {
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.font = pixel
      ? "950 " + size + 'px "Nunito Variable"'
      : "800 " + size + 'px "Plus Jakarta Sans Variable"';
    ctx.fillText(value, x, y, maxWidth);
  }
  rect(0, 0, 1080, 1350, "#fffcf6");
  ctx.drawImage(club, 264, 25, 552, 368);
  rect(0, 398, 1080, 7, "#ffe596");
  text(games[r.game].name, 54, 484, 94, gold, "left", 615, true);
  text(
    r.practice ? "SOLO PRACTICE" : "FINAL SCORES",
    1025,
    483,
    30,
    mint,
    "right",
    330,
  );
  const split = rank.length > 8,
    cols = split ? 2 : 1,
    rows = Math.ceil(rank.length / cols);
  const h = Math.min(149, 688 / rows),
    w = 988 / cols;
  const tile = faces.naturalWidth / 4;
  rank.forEach((p, i) => {
    const pos = rank.findIndex((q) => q.score === p.score) + 1;
    const y = 553 + (i % rows) * h,
      x = 46 + Math.floor(i / rows) * w;
    const win = pos === 1 && p.score > 0;
    rect(x + 6, y, w - 12, h - 9, win ? "#fff1bf" : "#f3f1ed", 12);
    if (win) rect(x + 6, y, 7, h - 9, "#ffcd35");
    const mid = y + (h - 9) / 2,
      a = Math.min(h - 22, split ? 62 : 90);
    text(
      "#" + pos,
      x + (split ? 46 : 72),
      mid,
      split ? 35 : 48,
      win ? gold : muted,
      "center",
      split ? 56 : 99,
      true,
    );
    const ax = x + (split ? 83 : 145);
    ctx.save();
    ctx.beginPath();
    ctx.arc(ax + a / 2, mid, a / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      faces,
      (p.avatar % 4) * tile - (p.avatar === 14 ? 7 : 0),
      Math.floor(p.avatar / 4) * tile +
        (p.avatar >= 4 && p.avatar <= 7 ? 10 : 0),
      p.avatar === 14 ? tile - 11 : tile,
      p.avatar === 14 ? tile - 11 : tile,
      ax,
      mid - a / 2,
      a,
      a,
    );
    ctx.restore();
    const start = ax + a + (split ? 14 : 27),
      end = x + w - (split ? 105 : 180);
    text(p.name, start, mid, split ? 27 : 39, cream, "left", end - start);
    text(
      p.score + (p.score === 1 ? " pt" : " pts"),
      x + w - (split ? 18 : 42),
      mid,
      split ? 31 : 52,
      win ? gold : mint,
      "right",
      split ? 82 : 140,
      true,
    );
  });
  text(
    rank.length +
      " players   /   " +
      r.rounds +
      (r.rounds === 1 ? " round" : " rounds"),
    54,
    1285,
    30,
    muted,
  );
  text("Butterloop", 1024, 1284, 56, cream, "right", 400, true);
  return c.toDataURL("image/png");
}
export function Recap({ r, rank, Modal }) {
  const [src, S] = useState(""),
    [busy, B] = useState(false),
    [err, E] = useState(false);
  async function preview() {
    B(true);
    E(false);
    try {
      S(await draw(r, rank));
    } catch {
      E(true);
    } finally {
      B(false);
    }
  }
  return (
    <>
      <button className="recap" onClick={preview} disabled={busy}>
        <ImageIcon size={18} />
        {busy ? "Drawing…" : "Get scorecard"}
      </button>
      {err && <p role="status">Couldn’t draw your card. Try again.</p>}
      {src && (
        <Modal close={() => S("")}>
          <h2>Scorecard</h2>
          <img
            className="cardPreview"
            src={src}
            alt={"Final standings for " + games[r.game].name}
          />
          <a
            className="full"
            href={src}
            download={"butterloop-" + r.game + ".png"}
          >
            <Download size={22} />
            Save image
          </a>
        </Modal>
      )}
    </>
  );
}
