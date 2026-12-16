# Executive Review Dashboard

This folder contains an app created with ArcGIS Experience Builder AI. It has every file the app runs. The browser runs the files as they are. There is no build step and no `npm install`.

## Run it

Serve this folder from any static web server and open `index.html`. It opens without a signed-in user, so it shows public content only. To deploy it with sign-in, export it from ArcGIS Experience Builder AI.

## Files

- `src/`: the App's code. Each file in `src/behaviors/` is one behavior. `src/styles/app.css` is the App's stylesheet.
- `design/`: the App's look. `DESIGN.md` describes it, `tokens.json` holds its colors, type, spacing and corners, and `manifest.json` names it and its logo.
- `app.json`: the layout, the widgets, the light or dark mode and the list of behaviors.
- `map.json` or `scene.json`: the map.
- `index.html` and `runtime/`: the app's generated runtime.
- `nova-app.d.ts` and `nova-design.schema.json`: types and a schema for editors.

ArcGIS Experience Builder AI writes `app.json`, the map, `index.html`, `runtime/`, `nova-app.d.ts` and `nova-design.schema.json`. You can edit `src/` and `design/` in any editor. AGENTS.md has the rules for editing them, for a person and for a coding agent.

This README, AGENTS.md, `package.json` and `jsconfig.json` are yours. The app editor does not change them.
