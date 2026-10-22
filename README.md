# Kavali Vara Prasad: Data Analyst Portfolio

React + TypeScript + Vite. Runtime dependencies: `react`, `react-dom` only. Fonts (Newsreader, IBM Plex Sans) are self-hosted from `src/assets/fonts` under the SIL OFL.

## Project layout
- `src/App.tsx` — page composition and interactions
- `src/components/` — reusable visual pieces (charts and icons)
- `src/config/` — site identity and optional links
- `src/data/` — resume-grounded portfolio content and chart values
- `src/styles/` — global styles
- `src/assets/fonts/` — self-hosted fonts and their licenses
- `public/` — files copied directly to the built site, including the resume PDF

## Run
```
npm ci             # exact versions from package-lock.json (use this, not npm install)
npm run dev       # local
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/
```
The build uses a relative base (`./`), so `dist/` works at a domain root or a sub-path (e.g. GitHub Pages).

## Before publishing
Edit `src/config/siteConfig.ts`. Any empty URL is hidden everywhere; nothing is fabricated.
- `github`, `linkedin`
- `projects.*Repo`, `projects.*Demo` for DoomScroll, City Complaint, InfraViz, and Placement Intelligence

The resume is `public/Prasad-Resume.pdf` and is linked from the header, hero, and contact section. Replace the file (same name) when the resume changes.

## Charts
Every chart is drawn from figures documented in the resume (`src/data/portfolio.ts`). Bars start at zero and every value is printed as text. Do not add chart data that is not in the resume or the project itself.

## Troubleshooting: `TS2688 Cannot find type definition file for '...'`
Cause: with no `types` list, TypeScript auto-includes every folder in `node_modules/@types`, so one empty or half-installed folder (interrupted install, cloud-synced folder, mixed Node versions) fails the whole build.
- `tsconfig.app.json` pins `"types": ["vite/client"]` and `tsconfig.node.json` pins `"types": []`, so stray `@types` folders no longer break the build. Keep these lines.
- If it still fails: delete `node_modules`, `dist`, and any `*.tsbuildinfo`, then run `npm ci` and `npm run build`.
- Node: Vite 6 needs Node 18, 20, or 22 and newer. Check with `node -v`.
