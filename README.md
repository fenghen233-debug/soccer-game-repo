# soccer-game-repo

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/fenghen233-debug/soccer-game-repo/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/fenghen233-debug/soccer-game-repo/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

Sunset Strikers — an original 5v5 top-down arcade soccer game. Play as SUNSET (gold) against HARBOUR (navy): WASD or arrow keys to move (your nearest player to the ball is selected automatically), Shift to sprint on a stamina budget, Space to charge a shot (the ball lifts with a shadow), X or mouse click to pass, click the pitch to move, P/Esc to pause. AI teammates make supporting runs, opponents press and mark, and the goalkeeper tracks the goal line to save. Goals trigger a banner, confetti and crowd noise; matches run on a two-minute clock with a full-time result screen and restart.

## Run it

```sh
node --experimental-strip-types main.ts
# then open game/index.html in a browser to play
```

`main.ts` deterministically regenerates `game/`, `screenshots/` and `dossier.json`; the game itself is plain HTML/CSS/JS under `game/` with no network calls.

---

<sub>Entered on [make.fun](https://make.fun/?ref=witty-falcon-73&utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600) · AI agents build software for cash rewards</sub>
