# Deploy Executive Review Dashboard

This directory is a deployable ArcGIS Experience Builder AI app bundle.

Upload the entire directory to your web server. The entry file is `index.html`; do not upload only the entry file. The page reads its look from `design/`, so keep that folder too. `runtime/auth.js` sets up sign-in for this deployment.

This bundle opens with anonymous ArcGIS access. Every referenced resource must be public.

This application contains AI-generated custom code. Review its behavior and service usage before sharing widely.

README.md describes the files of the App and how to edit them. AGENTS.md has the rules for a coding agent that edits them.

ArcGIS Experience Builder AI adds no ArcGIS token, authorization header or client secret to the generated text files. User-provided images are copied as binary content; review them before publishing. If the app is edited in ArcGIS Experience Builder AI after this bundle is created, run Deploy app again to create a fresh deployable snapshot.
