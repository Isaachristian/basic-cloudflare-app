# AGENTS.md

Guidance for AI coding agents working in this repository.

## Git workflow

- Do all work directly on `main`. Commit to `main` and push `main`.
- Do not create feature branches or open pull requests unless the user explicitly asks for one.

## Project overview

A basic test of Cloudflare infrastructure: a Cloudflare Worker (`src/worker.js`) plus a static frontend in `public/`, served through wrangler's `[assets]` setting.

- `npm run dev` starts the local dev server (`wrangler dev`).
- Files in `public/` are served first; any other path falls through to the worker.

## Frontend (`public/`)

Vanilla JavaScript web components, no framework or build step.

- `app-router.js`: hash-based router (`#/login`, `#/dashboard`, ...).
- `pages/page-*.js`: one component per page.
- `components/app-*.js`: shared pieces such as the header and sidebar.
- `services/`: `auth.js` and `api.js` currently return mock data. Real calls to the worker go here.
- Custom element names must contain a hyphen, so keep the `app-` and `page-` prefixes. Each file name matches its tag name.
