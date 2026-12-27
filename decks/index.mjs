// Every deck by pack and game. Order matters: phones remember seen cards by position.
import { classic } from "../cards.mjs";
import { afterHours } from "../after-hours.mjs";
import { more } from "./more-prompts.mjs";
import { know } from "./know.mjs";
import { sync } from "./sync.mjs";
import { never } from "./never.mjs";
import { words } from "./words.mjs";
import { bluff } from "./bluff.mjs";
import { second } from "./second-batch.mjs";

// Drops accidental repeats, keeping the first copy.
const unique = (deck) => [
  ...new Map(deck.map((card) => [card.prompt.toLowerCase(), card])).values(),
];
const build = (pack, original) => ({
  ...Object.fromEntries(
    ["fill", "who", "hot", "red"].map((game) => [
      game,
      unique([...original[game], ...more[pack][game]]),
    ]),
  ),
  know: unique([...know[pack], ...second[pack].know]),
  sync: unique([...sync[pack], ...second[pack].sync]),
  never: unique([...never[pack], ...second[pack].never]),
  clue: unique(words[pack]),
  meld: unique(words[pack]),
  bluff: bluff[pack],
});
export const decks = {
  classic: build("classic", classic),
  after: build("after", afterHours),
};
