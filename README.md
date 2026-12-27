# Butterloop Party Games

**Ten party games for two to twenty people, on the phones you already have.** Open a room, scan the code, play. No app, no account, no ads.

### [▶ Play at play.butterloop.com](https://play.butterloop.com)

[![The start page on a laptop and a game lobby on a phone](docs/hero.png)](https://play.butterloop.com)

## The games

| Game | Players | In one line |
|---|---|---|
| 🧠 **Mind Meld** | 2 | Two words appear. Both type the word that connects them, until you type the same one |
| 🔎 **Know Me?** | 2-20 | One answers in secret, the others guess |
| 🧲 **In Sync** | 2-20 | Would you rather, together |
| ✋ **Never Ever** | 2-20 | Own up, then guess about the others |
| 💡 **One Word Clue** | 2-20 | Crack the secret word from one-word clues |
| 🕵️ **Two Truths** | 2-20 | Spot the lie |
| ✏️ **Fill Me In** | 3-20 | Finish the sentence, vote for the funniest |
| 💬 **Who Said That?** | 3-20 | Guess who wrote which answer |
| 🔥 **Hot Takes** | 3-20 | Split the room exactly in half |
| 🚩 **Red Flag** | 3-20 | Invent the dealbreaker |
| 🎡 **Truth or Dare** | 1-20 | A spinning wheel for one shared phone |

![Writing an answer, voting, picking a side and the Truth or Dare wheel](docs/phones.png)

## Why it works at a party

- **Joining takes seconds.** Scan the QR code or type five letters.
- **About 2,800 cards, and they do not repeat.** The room picks cards that nobody present has seen, even on another evening.
- **Nobody to play with? Play with bots.** Seven games have a solo mode with three scripted players.
- **Refreshed the page? You are back in.** Your seat is kept, and if the host leaves, somebody else takes over.
- **Works at home without the internet.** Run it on your computer and everyone on the Wi-Fi can join.

There is a Classic pack and an **After Hours pack for adults**. After Hours is about sex and relationships. It is off by default, and in a room a game with it only starts after every player has said they are 18 or older and want to play. That is a self-declaration, not an identity check.

## Run it yourself

Needs Node 22.12 or newer.

```
npm install
npm run build
npm start        # prints an address for the phones on your Wi-Fi
npm test         # in a second terminal, with the server running
```

## Under the hood

| Part | What it does |
|---|---|
| [`engine.mjs`](engine.mjs), [`duo.mjs`](duo.mjs) | The rules, in plain JavaScript that runs the same on your computer and in the cloud |
| [`server.mjs`](server.mjs) | A small Node server for playing at home. `ws` is its only dependency |
| [`worker.mjs`](worker.mjs) | The same rooms on a Cloudflare Worker, one Durable Object for each |
| [`main.jsx`](main.jsx), [`DuoMatch.jsx`](DuoMatch.jsx), [`TruthDare.jsx`](TruthDare.jsx) | The screens, in React |
| [`decks/`](decks) | The cards |

[docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) has the scoring, privacy and hosting details. Ideas for cards and games are welcome as [issues](https://github.com/viraj-rgb/butterloop-play/issues).

## Licence

[MIT](LICENSE). Third-party parts keep their own licences, see [Notices.txt](Notices.txt).

---

More from Butterloop: [Dragon Pass racing](https://github.com/viraj-rgb/butterloop-race) · [Chess](https://github.com/viraj-rgb/butterloop-chess) · [Send](https://github.com/viraj-rgb/butterloop-send) · [butterloop.com](https://butterloop.com)
