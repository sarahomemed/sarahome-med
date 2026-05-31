# AGENTS.md

This document provides an overview of the project structure for AI agents working on this codebase.

## Project Overview

**SaraHome MED** – a single-page marketing website for a Romanian home medical care company. Built with TanStack Start (React SSR) and deployed on Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + inline styles |
| Language | TypeScript 5 (strict) |
| Deployment | Netlify |

## Directory Structure

```
├── public/
│   └── favicon.ico
├── src/
│   ├── routes/
│   │   ├── __root.tsx   # HTML shell, lang="ro", meta tags
│   │   └── index.tsx    # Full single-page site (all sections)
│   ├── router.tsx       # TanStack Router setup
│   └── styles.css       # Global resets + Tailwind import
├── netlify.toml         # Build config
├── vite.config.ts       # Vite plugins
└── package.json
```

## Key Concepts

### Single-Page Layout

All content lives in `src/routes/index.tsx`. Sections are identified by anchor IDs (`#acasa`, `#despre`, `#misiune`, `#servicii`, `#suport`) and the sticky nav links scroll to them.

### Sub-components (in index.tsx)

- `Card` – white rounded box with shadow, used to wrap section content
- `ServiceCard` – individual service tile with hover lift animation
- `ContactBox` – footer info block with icon + label

### Styling Approach

Inline styles are used for brand-specific colors (`#0a4f99`, `#2bc48a`, `#083d78`) because Tailwind's JIT cannot purge arbitrary color values. Tailwind is imported for any utility classes needed.

## Conventions

- Components: PascalCase
- Data arrays: defined at the bottom of the file
- Language: Romanian (`lang="ro"`, all user-facing text in Romanian)

## Development Commands

```bash
npm run dev    # Dev server on port 3000
npm run build  # Production build
```
