# Kavali Vara Prasad · Data Analyst Portfolio

An interactive portfolio covering product behavior, municipal services, education infrastructure, and placement modeling. Built with React, TypeScript, and Vite.

[Visit the live portfolio](https://prasadk1628.github.io/portfolio/)

## Selected work

| Project | What it explores | Source |
| --- | --- | --- |
| DoomScroll Analytics Engine | Viewing, likes, and consumption loops across four segments in a synthetic dataset with 855K+ behavioral events. The portfolio lets readers switch between the three metrics. | [Repository](https://github.com/prasadk1628/doomscroll-analytics-engine) |
| CivicLens | More than 16,000 municipal complaint records, with breakdowns by agency, category, location, and time. | [Repository](https://github.com/prasadk1628/CivicLens) |
| InfraViz | School infrastructure and teacher workload across Indian states using UDISE+ data. | [Repository](https://github.com/prasadk1628/InfraViz) |
| Placement Intelligence | An exploratory model using 215 student records to estimate placement outcomes. | [Repository](https://github.com/prasadk1628/Placement-Intelligence-System) |

The portfolio includes keyboard-accessible chart controls and expandable methodology notes. The hero artwork responds to pointer movement and respects the system’s reduced-motion preference.

## Run locally

Use Node.js 22 to match GitHub Actions.

```sh
npm ci
npm run dev
```

To type-check, build, and preview the production site:

```sh
npm run build
npm run preview
```

## Update the portfolio

| What to change | Where |
| --- | --- |
| Site identity, social links, repository links, and optional demos | [`src/config/siteConfig.ts`](src/config/siteConfig.ts) |
| Chart values, methodology, experience, and credentials | [`src/data/portfolio.ts`](src/data/portfolio.ts) |
| Project summaries and page interactions | [`src/App.tsx`](src/App.tsx) |
| Colors, type, responsive layout, and motion | [`src/styles/global.css`](src/styles/global.css) |
| Résumé download | [`public/Prasad-Resume.pdf`](public/Prasad-Resume.pdf) |

Empty URL fields hide their corresponding links. Keep the résumé filename when replacing the PDF so both download links continue to work. Use documented values when updating charts and describe the dataset and its limitations alongside the findings.

The original hero illustration was generated with ImageGen and is stored as an optimized WebP. Newsreader and IBM Plex Sans are self-hosted under the SIL Open Font License. [Hero artwork](src/assets/contour-sculpture.webp) · [Fonts and licenses](src/assets/fonts/)

## Deploy

GitHub Pages uses the repository’s GitHub Actions publishing source. On a push to `main`, the deploy workflow installs the lockfile dependencies, runs the production build, and publishes `dist/`. The relative Vite base lets the app and résumé work under `/portfolio/`. [Deployment workflow](.github/workflows/deploy.yml)

If TypeScript reports `TS2688` after an interrupted dependency install, run `npm ci` to recreate `node_modules`, then retry the build. The TypeScript configs declare the type packages the app and build need.
