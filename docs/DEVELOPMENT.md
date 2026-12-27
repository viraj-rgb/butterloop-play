# Butterloop Party Games: development

The code still uses the first name of the project, Backbench.

## Play locally

With Node.js 22.12 or newer, run `npm ci` and `npm run build` once. Then double-click **Start Backbench.cmd** on Windows or run `node server.mjs`. Fonts are part of the build. No registration or hosting account is needed.

Use the printed Wi-Fi URL ending in /play/ on your phone and your friends' phones. Everyone must be on the same trusted network and able to reach the computer. Keep the server running. The 127.0.0.1 address is only for this computer, including any QR it generates. Campus or guest Wi-Fi may isolate devices. A private hotspot can help. If port 4173 is taken, stop the earlier server or set PORT before launching.

- **Truth or Dare** is a one-device game. Tap Spin for a solo turn or add 2–20 nicknames on the same screen. The wheel picks a name and that person chooses Truth or Dare. Everyone gets a turn before names repeat. You can skip or draw another card. The wheel uses no room, bots or server connection after the page loads. Leaving the wheel clears the names.
- **Play with bots** opens a picker with the seven games that suit bots. Pick a game and a question pack. Three bots use scripted replies and vote at random. Refreshing ends solo play.
- **Browse games** includes rules, examples and shortcuts for each game.
- **Create room** supports 2–20 people including the host. Share the QR or five-character code. The host chooses a game and the number of rounds. Each game shows how many players it needs. New players join between games in the lobby.
- **Games for two:** Mind Meld (exactly two players), Know Me?, In Sync, Never Ever, One Word Clue and Two Truths. All except Mind Meld also work with up to 20. Mind Meld, One Word Clue and Two Truths need real people, so they have no bot mode.
- **Games for three or more:** Fill Me In, Who Said That?, Hot Takes and Red Flag. These rely on group voting.
- In the four group games, write in 60 seconds. Answers are shuffled and anonymous until results. Only one submission and vote per player per turn. Tied players share a rank.
- **Fill Me In** and **Red Flag** award a point per vote. **Who Said That?** gives a point per correct guess. **Hot Takes** awards the smaller of the agree and disagree counts. The last two games cycle through everyone's submission individually.
- Refresh the same tab to reconnect. The first connected player takes over when a host disconnects. A host can remove offline seats in the lobby. Returning to the lobby resets scores.

## Question packs

There are about 2,800 cards across the games and both packs. Only select After Hours if everyone is 18+ and wants to play. One person confirms for the group on the shared Truth or Dare device.

Classic is the default. After Hours (18+) covers sex, attraction, jealousy and intimacy between consenting adults. The host selects the pack in the lobby. Everyone playing must opt in before the game can start. This is a self-declaration, with no identity check. Each return to the lobby clears previous opt-ins. The questions ship in the local files for offline play.

### No repeats

Each phone remembers the cards it has played in local storage, one bit per card. In the lobby it shares that with the room, and the room picks a card nobody present has seen. If everyone together has seen the whole deck, the room uses cards not yet played in that room, then starts again. Clearing site data or using a private window clears the memory. Cards are remembered by position, so only add new cards to the end of a deck. The decks are joined in decks/index.mjs, so add to the last file listed there for that game.

After Hours players can pass on any question. In the group games they still vote. Only a total of ready players is shown while writing. Votes trigger author reveals, so keep names and identifying details out of personal stories. Anonymous submission lasts only until reveal.

The short prompts take inspiration from [Jackbox party games](https://www.jackboxgames.com/blog/four-funny-games-for-funny-people) and [5 Second Rule](https://playmonster.com/brands/5-second-rule/). The shared wheel follows the [spin-the-bottle](https://truthordare.app/spin-the-bottle/) idea. Questions and replies were written for Backbench.

## Quick controls

Tap the characters on the home screen to say hi. Open a game to shuffle sample prompts. Tap Change avatar when joining or creating a room to see all 16 characters. Tap the QR to enlarge it. The speaker icon toggles sound effects. Standings expand after each completed round. Get scorecard creates a 1080 × 1350 PNG locally with nicknames, avatars and scores. Sharing it is up to you.

## Privacy and operations

This server is for trusted LANs only. It listens on all IPv4 interfaces over plain HTTP and WebSockets. No port forwarding. A room code is an invite, not authentication. Anyone with access to the server can create rooms. Use nicknames and avoid sensitive content. Tabs store their reconnect token in session storage. Nickname, avatar and sound preferences stay in local storage. Local rooms are in memory, expire after 10 minutes empty or 4 hours idle, and disappear when you stop the server. The server sees submissions and reveals authors after voting.

## Development

Run `npm ci` for build tools, then `npm run build` and `npm start`. Run `npm test` in a second terminal against that running server. TEST_PORT overrides the test port. Source is included. Games and server rules are in engine.mjs, two-player rules in duo.mjs and screens in DuoMatch.jsx, original prompts and scripted replies in cards.mjs and after-hours.mjs, all newer cards in decks/, repeat tracking in seen.mjs, bot logic in practice.mjs, wheel prompts and logic in wheel.mjs, and illustrations in art.jsx. New games need matching rules, art, styles, practice answers and tests.

play.butterloop.com runs on the Cloudflare Worker and SQLite Durable Object in worker.mjs and wrangler.toml. They are not needed to play at home. To emulate locally after building, use `npx wrangler dev --local` and open the printed root address. Quotas apply on the free tier. Review origin controls, abuse protection and deployment settings before public hosting. The local and cloud room stores are separate.
