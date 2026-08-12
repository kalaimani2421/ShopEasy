**Shopeasy — Agent Instructions**

This file gives concise guidance for AI coding agents working on this repository.

**Project Summary:**

- Small Vite + React application (SPA) implementing a simple e-commerce flow.
- Entry points: [src/main.jsx](src/main.jsx) and [src/App.jsx](src/App.jsx).
- Product data lives in [src/data/products.js](src/data/products.js).

**Quick Commands:**

- Start dev server: `npm run dev` (uses `vite`).
- Build for production: `npm run build`.
- Preview production build: `npm run preview`.
- Lint: `npm run lint` (uses `oxlint`).

**Key Files & Structure:**

- Routes and app state: [src/App.jsx](src/App.jsx)
- Pages: [src/pages](src/pages) (Home, Products, ProductDetails, Cart, Checkout, Login, Register)
- Reusable components: [src/components](src/components)
- Static/public assets: `public/` and [src/assets](src/assets)
- Project manifest: [package.json](package.json)
- Documentation: [README.md](README.md)

**Conventions & Notes for Agents:**

- Global app state (cart) is kept in `App.jsx` and passed to pages/components via props — preserve this pattern unless implementing a deliberate state refactor and documenting the change.
- Follow existing component naming and folder organization when adding files.
- Prefer small, incremental changes and run `npm run lint` before submitting patches.
- No test harness is present; if you add tests, include instructions in `README.md` and update this file.

**When Making Changes:**

- Run the dev server (`npm run dev`) to manually verify UI behavior.
- Run `npm run lint` and fix issues before committing.
- Update `README.md` with any developer-facing workflow changes (build, tests, environment).

**Why this file exists:**

This file is intentionally minimal and links to authoritative sources in the repo. It helps automated agents and new contributors quickly find build commands, important entry points, and conventions that affect safe edits.
