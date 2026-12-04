# eastavenue.law

Static rebuild of the East Avenue Law website (previously WordPress on GoDaddy), built with Astro + Tailwind CSS v4 and intended for Cloudflare Pages.

## Commands
- `npm install`
- `npm run dev`: dev server at http://localhost:4321
- `npm run build`: production build into `dist/`

## Cloudflare Pages settings
- Framework preset: Astro. Build command: `npm run build`. Output directory: `dist`.
- Node version: 22 (set `NODE_VERSION=22` if needed).

See `CLAUDE.md` for where content lives and the open items before launch.
