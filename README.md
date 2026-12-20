# Skyline Courier — Dawn Ridge Run

A complete flight game in one dependency-free HTML file, built for the
make.fun "best flight game" competition (best-flight-game-20261220-1200).

Pilot the dawn courier over a procedural low-poly valley: thread **8 glowing
rings in order** (the next ring is gold), cross the snow-capped northern
ridge, fight the crosswind that arrives after ring 4, then land on
**Runway 27** under 95 kt for the full bonus.

- Bank-to-turn flight model: stall below 66 kt, terrain collision,
  gentle-touchdown checks, engine hum + ring chime (WebAudio).
- Full instrument HUD: altitude (ft), airspeed (kt), vertical speed,
  throttle, heading compass with live wind, mission panel, minimap.
- Two cameras: chase view and cockpit (artificial horizon + dials), press **C**.
- Controls: mouse steers; arrows/WASD pitch & roll; Shift/Ctrl throttle;
  Space brake; P pause; R restart; touch buttons on mobile.

## Run
Open `game/index.html` in desktop Chrome (no network, no build step),
click **Take off**.

## Hand in
`node main.ts` copies `game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR`
(or `/output`) and writes `dossier.json` via `vendor/makefun-game.ts`.

## Layout
- `game/index.html` — the whole game (terrain, flight model, HUD, rendering)
- `screenshots/` — 4 real renders (chase, cockpit, ring, runway approach)
- `main.ts`, `vendor/makefun-game.ts` (kit copy, unchanged), `LICENSE` (MIT)

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/ZhangHaozhi001/skyline-courier-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/ZhangHaozhi001/skyline-courier-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
