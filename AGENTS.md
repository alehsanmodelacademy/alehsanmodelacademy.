# AGENTS.md

This project is a TanStack Start marketing site for AL Ehsan Model Academy.

## Architecture

- `src/routes/__root.tsx` defines the root document, global metadata, and stylesheet import.
- `src/routes/index.tsx` contains the full homepage experience for the academy.
- `src/styles.css` contains Tailwind setup and the custom visual system for the site.
- `public/images/logo.png` is the academy logo asset referenced by the homepage.
- `netlify.toml`, `vite.config.ts`, `tsconfig.json`, and `package.json` provide the Netlify, Vite, TypeScript, and package configuration from the TanStack Start scaffold.

## Coding Conventions

- Keep route-level page composition in `src/routes`.
- Prefer concise React components with static content arrays for repeated homepage items.
- Use Lucide React icons for interface symbols.
- Keep global visual tokens and responsive behavior in `src/styles.css`.
- Public assets that must be available by URL should live in `public`.

## Non-Obvious Decisions

No uploaded logo asset was present in `.netlify/assets`, so `public/images/logo.png` was generated as a simple academy mark. It can be replaced with an official logo using the same path without changing the React code.

The homepage uses a Google Maps embed for `Panditpur,Rupandehi,Nepal` and a fixed WhatsApp contact button for `+977 9704922117`, matching the requested contact flow.
