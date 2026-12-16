# Editing this App

Edit only the files under `src/` and `design/`. ArcGIS Experience Builder AI writes `app.json`, the map document, `index.html`, `runtime/`, `nova-app.d.ts` and `nova-design.schema.json`. Use it to change the layout, the widgets, the light or dark mode and the map.

## How the App starts

1. `index.html` loads `runtime/theme.js`. It reads the mode from `app.json` and the look from `design/tokens.json` and `design/manifest.json`, and shows the page once they apply.
2. `runtime/auth.js` sets up sign-in and loads `runtime/runtime.js`.
3. `runtime/runtime.js` reads `app.json` and the map, and draws the page.
4. It loads `src/styles/app.css`, imports each behavior file that `app.json` lists, and calls its default export with `app`.

## Behaviors

- Each file in `src/behaviors/` is one behavior, and its file name is the behavior id. A new file adds a behavior, and deleting the file removes it.
- A behavior file has `export const behavior = { ... }` and `export default async function install(app) { ... }`. `export const behavior` must be a literal object, because the app editor reads it without running the file.
- A behavior fills only the `customMount` blocks it lists in `mounts`, and those blocks must exist in `app.json`.
- Import other files under `src/` with relative paths that end in `.js`. Load ArcGIS Maps SDK modules with `app.import`.
- For types, write `/** @type {NovaBehavior} */` above `export const behavior` and `/** @param {NovaApp} app */` above `export default async function install(app)`. `nova-app.d.ts` has these types.
- Register a cleanup with `app.onCleanup` for everything a behavior adds to the page or the map.

## Look

- Colors, type, spacing, corners, chart colors and the shape of panels go in `design/tokens.json`. `nova-design.schema.json` describes every value. Set a color for both `light` and `dark`, because a viewer can see either mode.
- `design/DESIGN.md` describes the look in words: its tone, layout, type and colors.
- `src/styles/app.css` holds rules that `tokens.json` has no value for, such as a border on one side of one block. Use the design's values through `var(--app-*)` and `var(--calcite-color-*)`, and do not set those variables there. Select the page by `#app-header`, `#app-title`, `#app-view`, `[data-region="left"]` and `[data-block-id="<id>"]`. Other class names change between versions.
- Content a behavior draws outside CSS, such as a canvas, reads `app.theme.current` and `app.theme.accentColor`, and follows `app.theme.onChange`.

## Checks

- The app editor checks and applies the files when you open or reload Preview. A file with a problem is listed with its line, and Preview runs the last version that passed.
- Do not put a token, a password or another secret in any file.
- To see a change, reload the Preview, or serve this folder from a static web server.
