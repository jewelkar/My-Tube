# Copilot Instructions for This Codebase

## Overview
This project is a React application bootstrapped with Vite. It uses modern React (JSX, hooks) and is organized for clarity and rapid development. The codebase is minimal, focusing on core React/Vite patterns.

## Key Structure
- `src/` — Main source code
  - `components/` — Reusable React components (e.g., `Header.jsx`)
  - `assets/` — Static assets (SVGs, images)
  - `App.jsx`, `main.jsx` — App entry points
- `public/` — Static files served as-is
- `vite.config.js` — Vite configuration
- `eslint.config.js` — ESLint rules

## Build & Run
- **Development:** `npm run dev` (starts Vite dev server with HMR)
- **Production Build:** `npm run build`
- **Preview Production:** `npm run preview`
- **Lint:** `npm run lint` (uses ESLint config)

## Patterns & Conventions
- Use functional React components and hooks.
- Component files are PascalCase and live in `src/components/`.
- CSS is colocated (`App.css`, `index.css`) and imported directly in JS/JSX files.
- SVGs and images are imported from `src/assets/` or `public/`.
- No TypeScript or advanced state management (e.g., Redux) is present by default.

## Integration Points
- Vite plugins: see `vite.config.js` for any custom plugins or settings.
- ESLint: see `eslint.config.js` for linting rules.
- No backend/API integration is present in the starter; add API logic in `src/` as needed.

## Example: Adding a Component
1. Create `src/components/MyComponent.jsx`:
   ```jsx
   export default function MyComponent() {
     return <div>Hello!</div>;
   }
   ```
2. Import and use in `App.jsx`:
   ```jsx
   import MyComponent from './components/MyComponent';
   // ...
   <MyComponent />
   ```

## References
- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)

---
If you add new conventions or workflows, update this file to keep AI agents productive.
