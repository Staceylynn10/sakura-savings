SAKURA SAVINGS — 2027

This is a complete Vite + React project. The Netlify build settings are already
included in netlify.toml.

RUN LOCALLY
1. Extract this ZIP.
2. Open the extracted "sakura-savings-ready" folder in VS Code.
3. Open Terminal in that folder (the folder containing package.json).
4. Run: npm install
5. Run: npm run dev
6. Open the local URL shown in the terminal.

BUILD FOR DEPLOYMENT
Run: npm run build
The production website is generated in the "dist" folder.

DEPLOY TO NETLIFY
Option A — GitHub:
1. Push the project files to a GitHub repository (do NOT upload node_modules or dist).
2. In Netlify, choose Add new project / Import an existing project.
3. Select the GitHub repository.
4. Netlify reads netlify.toml automatically. Build command: npm run build
   Publish directory: dist
5. Deploy.

Option B — Manual deploy:
1. Run npm install, then npm run build.
2. In Netlify, use the manual deploy / deploy manually option.
3. Drag the generated "dist" folder into the deploy area.

IMPORTANT
- .gitignore excludes node_modules, dist, and environment files.
- netlify.toml includes the build command, publish folder, and SPA fallback.
- Daily amounts are based on day-of-year: Jan 1 = PHP 1, Dec 31 = PHP 365.
- The 2027 challenge total is PHP 66,795.
- Progress is stored in localStorage in the current browser/device. It does not
  automatically sync between different devices or browsers.
- For iPhone Home Screen installation, deploy to a public HTTPS Netlify URL,
  open it in Safari, tap Share, then Add to Home Screen.
