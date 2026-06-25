# Lingyun Zhao AI Engineer Portfolio

Foundation version of a static personal portfolio website for Lingyun Zhao, a Sydney-based full-stack and big data software engineer transitioning into AI Engineer, GenAI Engineer, Applied AI Engineer, AI Product Engineer, and Full-stack AI Engineer roles.

The visual direction is an original magical notebook and parchment-inspired portfolio style. It uses hand-drawn-feeling borders, map-like system sketches, spellbook-style project cards, and CSS-only decorative details. It does not use Harry Potter names, characters, official symbols, house names, logos, or copyrighted assets.

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- Static site only

## Local Setup

```bash
npm install
npm run dev
```

The development server will print a local URL, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
```

- `npm run dev` starts the local Vite development server.
- `npm run build` type-checks the project and creates a production build.
- `npm run preview` serves the production build locally.

## Project Structure

```text
src/App.tsx
src/main.tsx
src/index.css
src/data/projects.ts
src/data/skills.ts
src/components/Hero.tsx
src/components/About.tsx
src/components/MemoryVialPlaceholder.tsx
src/components/ProjectCard.tsx
src/components/ProjectSpellbook.tsx
src/components/Skills.tsx
src/components/ArchitectureMap.tsx
src/components/Contact.tsx
```

## Future GitHub Pages Deployment

This project is static and can be deployed to GitHub Pages later. A future deployment phase should add:

- repository-specific Vite `base` configuration if needed
- a GitHub Actions workflow for build and Pages deployment
- final LinkedIn, GitHub, and email links
- production screenshots for the project cards

## Next Planned Phase

The next planned phase is the **Memory Vial Reveal** animation. The current site includes a static placeholder section and keeps the structure ready for a future `MemoryVialReveal` component.
