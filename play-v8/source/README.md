# Team 313 v8, browser edition

[Play it](https://slimx-games.github.io/project-strike/play-v8/)

GitHub Pages serves files and cannot run the v8 game server. This edition runs the unchanged room and game engine from the v8 preview package in a background worker of your browser (`SharedWorker`). Windows of the same browser share that worker, so a mission continues when the leader closes a window. Campaigns are saved in the browser (IndexedDB).

It cannot connect different devices. That needs the server in the preview package. In a browser without `SharedWorker` the game works solo in one window.

| File | Purpose |
| --- | --- |
| `worker.mjs` | Creates, joins and resumes the room. Follows `server/main.mjs` |
| `room-base.mjs` | The Colyseus `Room` functions that `server/room.mjs` uses |
| `client.mjs` | Connects the lobby to the worker in place of HTTP and the Colyseus SDK |
| `store.mjs` | Saves campaigns. Follows `server/store.mjs` |
| `web.mjs`, `words.mjs` | Browser versions of the Node functions, and the texts that differ |
| `build.mjs` | Builds the page. Stops if the package no longer matches |
| `check.mjs` | Plays the page in Chromium |

The other files in `play-v8/` are generated. To rebuild them, extract `Team-313-v8-Preview.zip`, use Node.js 24 and run:

```sh
(cd Team-313-v8-Preview && npm ci --include=dev --ignore-scripts)
node play-v8/source/build.mjs Team-313-v8-Preview
```

Differences from the server preview: one player can start any mode except a duel, voice and the connection test are left out, and leaving the recovery code empty continues your last campaign.
