# 7-Year Mastery Roadmap & Entrance Concept Tracker (2026–2033)

A responsive React + Vite learning dashboard for a Grade 6 learner building foundations toward Indian undergraduate entrance pathways.

## Run locally
```bash
npm install
npm run dev
``

## Production build
```bash
npm run build
npm run preview
``

## Netlify
- Build command: `npm run build`
- Publish directory: `dist`

## Features
- Organized navigation: Study dashboard, 7-year curriculum, Entrance pathways, Resource library, and Data & backup
- Focused grade selector: explore one of the seven Grade 6–12 playbooks at a time, with previous/next navigation
- Complete seven-year curriculum view with all 47 detailed focus areas, themes, rhythms, habits, contests, books, concept rationales, and learning resources
- Four-step mastery ladder and Grade 12 exam-season planning timeline
- Curated free learning hub with direct links
- Grade 6–12 playbooks, daily rhythms, golden habits, contests and book suggestions
- Separate interactive tracker with 49 broader concept cards across seven grades, exam tags, and prerequisite bridges
- Deep-mastery modal: curated video, lab, notes and practice links; four-step checklist; status; personal notes; custom links
- Entrance readiness explorer with grade progression and completion-based percentage
- Curated resources grouped into Grades 6–8, 9–10 and 11–12
- XP, ten scholar ranks, overall and grade progress
- localStorage persistence plus JSON export and restore
- Responsive layout for desktop and mobile

## Data and accuracy
Progress is stored in the current browser's localStorage. It does not automatically sync across devices or browsers. Export a JSON backup before changing devices or clearing browser data. The readiness percentage measures completion of mapped topics, not an admissions prediction. Verify eligibility, syllabus, exam patterns, contest availability and official links each year; details may change before 2033. IISER / NEST candidates should add Biology coverage where relevant.

## Stack
React, Vite, Tailwind CSS v4 (Vite plugin), Lucide React.
