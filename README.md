# ThaliPlan

Offline Android app that plans a household's weekly Indian meals, builds the grocery list and logs grocery spend.

## What it does
- **Home**: today's meals as a thali you tap to mark eaten, prep reminders for tomorrow, week strip, month spend, in-season produce
- **Plan**: week and month calendar; day types (vrat, cheat, eating out, fast, away); generate any date range; swap, lock or hand-pick meals; repeat last week; share the plan
- **Grocery**: list from the plan scaled by people eating, pantry staples left off, estimated cost, share on WhatsApp, log as an order
- **Spend**: order log by store, monthly total, budget tracking, 6-month trend
- **More**: dish and ingredient library with custom entries, pantry, insights (calories, protein, meals eaten, weight), settings, backup export/import, light and dark theme
- Planner respects city and season (34 cities), diet, allergies, excluded ingredients, weekly themes, meal setups, budget level, portion size and variety

Calorie, protein and price figures are estimates.

## Layout
| Path | Contents |
|---|---|
| `src/data.js` | Ingredient and dish master data, cities |
| `src/app.js` | State, planner, calendar, grocery, spend, library, settings |
| `src/ui.js` | Icons, theme, home, more, pantry, insights, welcome flow, startup |
| `src/style.css` | Design tokens and styles |
| `android/` | WebView shell: manifest, two smali classes, icon |
| `build.py` | Bundles `src/` into one `dist/index.html` |
| `package.sh` | Builds and signs the APK into `release/` |
| `release/` | Signed APKs |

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
