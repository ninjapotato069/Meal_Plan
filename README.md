# ThaliPlan

Offline Android app that plans a household's weekly Indian meals, builds the grocery list and logs grocery spend.

## What it does
- **Today**: your next meal drawn as a thali, today's meals to tick off, prep reminders for tomorrow, a nudge to plan next week, month spend, in-season produce
- **Plan**: week and month views with illustrated meals and day themes (vrat, paneer, chicken, dal, seafood, egg, mutton); swap from several full-meal options, keep or hand-pick meals, undo after big changes; week poster image to share
- **Plan your week**: one screen for the week's choices: vrat, cheat, eating-out and away days, themes, ingredients to skip this week, things to use up, dishes you want, food style, budget, people eating, meal routine
- **Grocery**: list from the plan scaled by people eating; per item: search on Blinkit, Zepto, Instamart or BigBasket, mark as already at home, keep in pantry, or skip it and change the meals; share or log as an order
- **Spend**: order log by store, monthly budget set in place, six-month trend
- **More**: illustrated dish library with ratings and your own dishes, insights, household, kitchen, routine, backup and updates, light and dark theme
- Planner respects city and season (34 cities), diet, allergies, skipped ingredients, weekly themes, meal routines, budget level, portion size and variety. Food style and season relax only when nothing else fits; diet, allergies and skipped ingredients never do.

All food art is drawn in code (SVG), so the app stays offline and small. Calorie, protein and price figures are estimates.

## Layout
| Path | Contents |
|---|---|
| `src/data.js` | Ingredient and dish master data, cities |
| `src/core.js` | State, storage, planner (generator, swaps, weekly options), grocery maths |
| `src/art.js` | Food illustration engine: dishes, thali meals, day-theme glyphs, ingredient icons |
| `src/ui.js` | Navigation and overlays, Today, Plan, day view, swap, dish page, Plan your week |
| `src/ui2.js` | Grocery, Spend, More and settings pages, poster, welcome, update check |
| `src/ui3.js` | Actions, events, start-up |
| `src/style.css` | Design tokens and styles |
| `android/` | WebView shell: manifest, theme, adaptive icon, smali classes (`MainActivity`, `Client`, `Bridge` for sharing and saving images) |
| `build.py` | Bundles `src/` into one `dist/index.html` |
| `package.sh` | Builds and signs the APK into `release/` |
| `release/` | Latest signed APK and `version.json` for the in-app updater |

## Build
```
python3 build.py                      # web bundle only; open dist/index.html in a browser
KS=release.jks KS_PASS=... ./package.sh   # signed APK
```
`package.sh` needs Java 17+ and two jars in `tools/` (`apktool_3.x.jar`, `apksigner.jar`). The signing keystore is not in this repository; updates install over an existing copy only when signed with the same key.

## Releasing an update
1. Edit `release/version.json`: raise `version` and `code`, point `url` at the new APK name, list the changes in `notes`.
2. Run `package.sh` (it stamps the version into the app and the APK).
3. Commit and push `release/`. Installed apps read `release/version.json` from `main` once a day, or on demand from More > Check for updates, and offer the download.

Display font: Baloo 2 (SIL Open Font License, see `src/baloo2-OFL.txt`).
