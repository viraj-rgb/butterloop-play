// Tracks which cards have been played, as one bit per card, so a phone can
// remember thousands of cards in a few hundred bytes and share them with a room.
export function encodeSeen(indices, size) {
  const bytes = new Uint8Array(Math.ceil(size / 8));
  for (const i of indices)
    if (Number.isInteger(i) && i >= 0 && i < size)
      bytes[i >> 3] |= 1 << (i & 7);
  return btoa(String.fromCharCode(...bytes));
}
export function decodeSeen(bits, size) {
  let raw;
  try {
    raw = atob(bits || "");
  } catch {
    return [];
  }
  return Array.from({ length: size }, (_, i) => i).filter(
    (i) => (raw.charCodeAt(i >> 3) || 0) & (1 << (i & 7)),
  );
}
const random = (list) => list[Math.floor(Math.random() * list.length)];
/**
 * Picks a card index. Prefers cards nobody has seen, then cards not yet used in
 * this room, and only then starts the deck over (never the same card twice running).
 * @returns {{ index: number, used: number[] }} the pick and the new used list
 */
export function drawCard(size, used = [], seen = []) {
  const all = Array.from({ length: size }, (_, i) => i),
    usedSet = new Set(used),
    seenSet = new Set(seen),
    unused = all.filter((i) => !usedSet.has(i)),
    fresh = unused.filter((i) => !seenSet.has(i));
  if (unused.length) {
    const index = random(fresh.length ? fresh : unused);
    return { index, used: [...used, index] };
  }
  const index = random(all.filter((i) => i !== used.at(-1)));
  return { index, used: [index] };
}

const PREFIX = "seen:";
// Backup for private browsing, where storage can be blocked.
const memory = new Map();
export const loadSeen = (key, size) => {
  try {
    return decodeSeen(localStorage.getItem(PREFIX + key), size);
  } catch {
    return memory.get(key) || [];
  }
};
export function saveSeen(key, size, indices) {
  // Once a phone has seen everything, start its memory again from the latest card.
  const next = new Set(indices).size >= size ? indices.slice(-1) : indices;
  try {
    localStorage.setItem(PREFIX + key, encodeSeen(next, size));
  } catch {
    memory.set(key, next);
  }
  return next;
}
export const markSeen = (key, size, index) =>
  saveSeen(key, size, [
    ...loadSeen(key, size).filter((i) => i !== index),
    index,
  ]);
