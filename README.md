# CV Application (React + Vite)

A small React project scaffolded with Vite. Purpose: to master the component-based architecture of React by building a CV / resume application composed of reusable components.

## Screenshot

Replace the image below with a screenshot of your UI (place a file named `screenshot.png` in the project root or update the path).

![App screenshot](./public/CV-SS.png)

*Tip: take a screenshot of the running dev server and overwrite `screenshot.png`.*

## Goals / Purpose

- Learn and practice composing UI from small, focused React components.
- Explore state and props flow between components.
- Practice component organization, styling, and simple form/state management.

## Quick Start

Prerequisites: Node.js (LTS)

Install dependencies:
```
npm install
```

Run development server:
```
npm run dev
```

Build for production:
```
npm run build
```

Preview production build:
```
npm run preview
```

## Project structure (high level)

- src/
  - components/   — reusable UI components (header, form sections, previews, etc.)
  - pages/        — page-level composition
  - App.jsx       — app root composing components
  - main.jsx      — entry point

## Notes

- Keep components small and focused. Prefer composition over large monolithic components.
- Use props and lifting state up where appropriate to share data between components.

## Contributing

This repo is for personal learning. Tweak components, refactor, and experiment freely.
