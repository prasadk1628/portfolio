# Claude Code instructions — Prasad's Data Analyst Portfolio

You are working on a React + TypeScript + Vite portfolio for Kavali Vara Prasad.

## Source-of-truth rules
- `src/App.tsx` and the project descriptions are grounded in the supplied resume/project context.
- Never invent social URLs, repository links, live demos, achievements, or metrics.
- DoomScroll documented facts: 855K+ behavioral events, 5,000 users, 5,000 sessions, four behavior-based segments, Deep Consumers 65.28 items/session, Deep Engagers 50.79 items/session, Deep Engagers 9.18 likes/session vs 4.09 for Deep Consumers, loop behavior in 13.34% of sessions, 29% loop rate among Deep Consumers vs 4.56% among Light Passive users.
- City Complaint: 16,000+ municipal complaint records; Python, Pandas, Streamlit, geospatial heatmaps, agency KPI dashboards, dynamic filtering.
- InfraViz: UDISE+ data, Python, Tableau, state comparisons, education infrastructure gaps and teacher-overload patterns.
- Decodelabs dates in current resume: May 2026–June 2026. Do not extend the role to present without updated evidence.
- Label job simulations as simulations, never employment.
- Do not claim causal effects from observational analysis.

## Design
- Dark editorial, deep navy, restrained cobalt accent; sand is reserved as the second data-series color. Newsreader (headings) + IBM Plex Sans (body), self-hosted.
- No decorative data: every chart value must come from the documented figures above. No invented percentages, random bars, or placeholder heatmaps.
- No visible text under 13px. No all-caps tracked labels, no numbered section eyebrows (numbers only for real sequences, e.g. the pipeline).
- Preserve responsive layouts, accessible focus states, semantic HTML, and reduced-motion support.
- Keep the flagship DoomScroll case study visually prominent.
- Do not add heavy animations, 3D, or dependencies without a clear reason.

## Before completion
1. Run `npm install`.
2. Run `npm run build` and fix TypeScript/build errors.
3. Test navigation and mobile menu.
4. Confirm the resume link downloads the real PDF (header, hero, contact) at a domain root and a sub-path.
5. Confirm optional links remain hidden when unconfigured.
6. Report which checks actually ran. Do not claim browser testing unless you used a browser.

## Open questions for the author (do not guess)
- Is the DoomScroll dataset real or generated/simulated? The resume says "data generation". Label it accordingly in the case study once confirmed.
- What counts as a "consumption loop"? Add one sentence to Finding 2.
- Name of the fourth behavior-based segment.
- Verified project repo/demo URLs (GitHub profile and LinkedIn are configured; project-level links are still empty and hidden).
