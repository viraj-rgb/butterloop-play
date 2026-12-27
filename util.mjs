export const uid = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (v) =>
    v.toString(16).padStart(2, "0"),
  ).join("");
export const check = (ok, msg = "That move is unavailable.") => {
  if (!ok) throw Error(msg);
};
export const clean = (s, n) => {
  check(typeof s === "string");
  s = s.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g, " ").trim();
  check(s.length && s.length <= n, "Check your entry and try again.");
  return s;
};
export function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
