# ThaliPlan

Offline Android app that plans a household's weekly Indian meals, builds the grocery list, and logs what you eat, drink and spend.

## What it does
- **Today**: the day's meals as a turning plate. Tick, cook, swap or skip each one. Below it the tracker, tonight's prep, the week, new dishes and what's in season.
- **Plan**: week board and month view. Themes (vrat, paneer, chicken, dal, seafood, egg, mutton), cheat, fasting, eating-out and away days. "Plan your week" takes what to skip, what to use up, dishes you want, food style, budget and people eating. Week poster to share.
- **Log** (centre button): meals, 130 everyday foods plus every dish, water, sleep, movement, weight, habits, groceries and notes, each with its time.
- **Track**: a masala dabba with seven bowls (calories, protein, water, fruit and veg, movement, sleep, habits). Day, week and month views, charts, streaks, plain-language findings and a week report image.
- **Grocery**: list from the plan, scaled to people and portions. Add your own items, find an item on Blinkit, Zepto, Instamart or BigBasket, save the cart as an order. Monthly spend against a budget.
- **Recipes**: every dish, scaled to servings, with cook mode and timers.
- **Reminders** for meals, prep, water, weigh-in and planning.
- **Your data**: CSV of the log, daily summary and orders, a backup file, and a second copy the app keeps on the phone.
- **Updates**: new app versions download and install from inside the app. New dishes arrive as packs without a new version.

The planner respects city and season (34 cities), diet, allergies, skipped ingredients, themes, routines, budget and variety, and sizes portions to each person's calorie target. Food style and season relax only when nothing else fits. Diet, allergies and skipped ingredients never do.

Everything is drawn in code, so the app is small and works offline. Calories, protein and prices are estimates.

## Layout
| Path | Contents |
|---|---|
| `src/data.js`, `src/foods.js` | Ingredients, dishes and cities; everyday foods for the log |
| `src/recipes_a.js`, `src/recipes_b.js` | Recipe text, one line per dish: `Name\|minutes\|step\|...\|Tip: ...`. Amounts per serving in tokens the app scales: `{0.5t}` teaspoons, `{1T}` tablespoons, `{1n:chilli/chillies}` counts, `{200ml}`, `{30g}`; `{10m}` is a timer |
| `src/core.js` | State, storage, the planner, portions, grocery maths |
| `src/log.js` | The log, targets, daily stats, findings, exports |
| `src/art.js`, `src/dabba.js` | Dishes, thalis, day glyphs and ingredient icons; the masala dabba and its pictograms |
| `src/kit.js` | Icons, theme switching, sheets, toasts, shared pieces |
| `src/today.js`, `plan.js`, `track.js`, `shop.js`, `dish.js`, `you.js` | One file per area |
| `src/recipes.js`, `src/poster.js` | Recipe views and cook mode; week poster and week report images |
| `src/app.js` | Actions, events, navigation, start-up |
| `src/style.css`, `tools/palettes.py` | Styles; the twelve colour pairings, checked for contrast at build time |
| `android/java/` | The Android side: one WebView, the `ThaliNative` bridge (sharing, files, backup copy, system bar colours, cooking timer, updates), reminders |
| `android/stubs/` | Signatures of the Android calls used, so the app compiles without an SDK |
| `build.py`, `package.sh`, `tools/icons.py` | Web bundle; signed APK; app icon |
| `release/` | Latest APK, `version.json`, `changelog.json`, `dishes.json` |

## Build
```
python3 build.py                          # web bundle only; open dist/index.html in a browser
KS=release.jks KS_PASS=... ./package.sh   # signed APK
```
`package.sh` needs a JDK (17+) and three jars in `tools/`: `apktool_3.x.jar`, `apksigner.jar` and `bundletool-all-*.jar`. The signing key is not in this repository. Updates install over an existing copy only when signed with the same key.

## Releasing an app update
1. In `release/version.json` raise `version` and `code`, point `url` at the new APK name and list the changes in `notes`. Add the same notes to the top of `release/changelog.json`.
2. Run `package.sh`.
3. Commit and push `release/`. Installed apps read `version.json` from `main` once a day, or from Updates > Check now.

## Adding dishes without an app update
Edit `release/dishes.json`, then raise `v` there and `pack` in `release/version.json` to the same number, and push.

- Add lines, never remove them: past menus refer to these dishes. Set `fresh` to how many lines at the end are new, so only those are marked New.
- `ing`: `id|name|category|kcal|protein|carbs|fat|Rs per kg|flags|zones|months|grams per piece|icon`, per 100 g. `icon` is another ingredient's id or a colour. Flags and categories are explained at the top of `src/data.js`.
- `dish`: `Name|slots|role|tags|zones|ingredient:grams,...|art`, for one serving. Slots are B, L, D, S. Roles: C full meal, P main, A dal, V sabzi, R roti or rice, I side, O soup, N snack.
- `art` is the name of a dish to borrow the picture from, or a short description: `dry #e98a3c cube:#f07f2a:11:.8 pea:#7bb542:8:.6`, or two parts joined by ` + ` such as `bhak #e9dfc8 2 + curd`. Kinds are `liq`, `dry`, `grain` and the breads in `src/art.js`; pieces are `shape:colour:count:size`.
- `rec`: recipe lines as in `src/recipes_a.js`.

## Fonts
Shrikhand for titles and Anek Latin for everything else, both under the SIL Open Font License (`src/*-OFL.txt`).
