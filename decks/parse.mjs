const rows = (text) =>
  text
    .trim()
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
export const lines = (text) => rows(text).map((prompt) => ({ prompt }));
export const choices = (text) =>
  rows(text).map((line) => {
    const [prompt, ...options] = line.split("|");
    return { prompt, options };
  });
export const pairs = (text) =>
  rows(text).map((line) => {
    const options = line.split("|");
    return { prompt: options.join(" or ") + "?", options };
  });
export const words = (text) =>
  text
    .split(/[,\n]/)
    .map((word) => word.trim())
    .filter(Boolean)
    .map((prompt) => ({ prompt }));
