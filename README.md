# Mastery OS — 7-Year Learning Roadmap (2026–2033)

A responsive, static learning dashboard for a Grade 6 learner building foundations through Grade 12 and exploring Indian undergraduate entrance pathways.

## Run locally
Open `index.html` in a browser, or serve the folder with `python3 -m http.server 8000`. No npm install, build step, framework, or backend is required.

## Netlify
Connect the GitHub repository to Netlify. The included `netlify.toml` publishes the repository root. No build command is required.

## Features
- Plain HTML, CSS and vanilla JavaScript; no React, Vite, JSX or package dependencies
- Mobile-friendly dashboard, grade playbooks, concept tracker, search and subject filters
- Full seven-year curriculum with all 47 detailed focus areas, rationale and suggested resources
- Four-step mastery ladder, grade habits, study rhythm, contests and books
- Entrance readiness explorer and curated resource library
- Four-step concept checklist, mastery status, personal notes and custom links
- XP, ranks, progress indicators, localStorage persistence and JSON backup/restore

## UI
Custom shadcn-inspired cards, badges, tabs, dialogs, forms and navigation; Pico CSS base stylesheet and Lucide icons. shadcn/ui itself is React-based and is not included in this framework-free version.

## Data notes
The detailed curriculum has 47 focus areas; the separate interactive tracker has 49 broader concepts. Progress is stored in this browser and does not automatically sync between devices. Export a JSON backup before changing devices. Readiness measures topic completion, not admission chances. Verify future exam dates, eligibility, syllabi and official resources each year. Add Biology coverage where relevant for IAT/NEST.
