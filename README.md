# Priyansh Saini • Portfolio V3

Use Node.js 22 LTS or newer and npm. Open the extracted project directory in VS Code and run

```sh
npm ci
npm start
```

Run `npm run build` to produce the optimized build folder. The default build needs no API keys. The project targets https://sudotron.github.io/Priyansh-Portfolio/. In a Git checkout with that origin and GitHub write access, `npm run deploy` pushes the build to gh-pages. Only run it when you intend to publish. The custom 404 page and social metadata use this same site path.

## What to try

- Auto uses the visitor’s local clock, with night from 7 pm to 6 am. The original landscape has drifting petals. Try matrix in the terminal. The waveform toggles synthesized ambience. It starts muted.
- Ctrl+K or the Terminal button opens a predefined command menu. Try help, whoami, ls projects, skills, education, contact, github, resume, theme night, theme sunset, theme auto or clear. Escape closes it.
- The Discord simulator uses illustrative data and timings. Try /player with #2PP for a deterministic mock profile. Select /cwlaudit to switch between Radar and Rounds. Original Discord screenshots are available below. The request diagram is illustrative.
- Pause the player stream, switch daily picks, try the Telegram commands and drag between skill nodes to rotate the constellation.

## GitHub activity

The browser requests up to 100 public repositories, recent public events and the latest commit on each of three recently pushed non-fork repositories. Counts cover fetched repositories. Languages are ranked by primary language per repository. Public API limits or blocked connections can cause a fallback to project links.

The default heatmap represents available events, not GitHub's full contribution calendar. To generate a 26-week calendar snapshot before a build, provide a GitHub token through GITHUB_TOKEN in a trusted shell and run `node scripts/calendar.mjs`. Review public/activity.json before publishing. Only dates and counts are written. Repeat to refresh. An empty days array restores event mode. Never put credentials in client variables or commit them.

## Optional live player lookup

Only /player supports live data. Run `node scripts/player-api.mjs` on a separate Node host with an outbound IP authorized for a Clash of Clans API token. Set COC_TOKEN only in the server environment. PORT defaults to 8787. PORTFOLIO_ORIGIN defaults to https://sudotron.github.io and must match the browser origin exactly. Serve /player over HTTPS with rate limiting at the reverse proxy. The sample has a shared limit of 40 calls per minute per process. Origin checking is not authentication. GitHub Pages cannot run this server.

Set REACT_APP_PLAYER_API to the public HTTPS URL ending in /player in .env.local and rebuild. Only this public URL belongs in the React app. Choose Live in /player to send the supplied tag to that server. The standalone preview runs in sample mode.

## Files

- src/data/config.js holds the links, education, toolkit and project copy.
- src/Component/App.jsx contains the page structure and original captures.
- Scene.jsx and Extras.jsx handle scenery, sound, terminal, cursor and timeline.
- Lab.jsx contains demos, radar charts and the skills constellation.
- Activity.jsx handles GitHub requests and fallback states.
- src/styles.css and src/Component/{lab,v3}.css style the page.
- public contains the résumé, landscape, social image, video and 404 page.
Audio starts muted. Sunset plays piano and birds. Night plays the full six-minute Frost Age Scenery Music track. Each theme resumes from its previous position. Theme switches fade out and stop the previous source. The dashboard includes a dated snapshot and refreshes public data independently.
