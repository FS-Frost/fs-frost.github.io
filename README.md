# fs-frost.github.io

Personal portfolio of **Eduardo Hinojosa (FS-Frost)** — Full Stack Developer, DevOps & AI enthusiast.

🔗 Live: https://fs-frost.github.io/

## Tech stack

- [SvelteKit](https://svelte.dev/) (Svelte 5) + `adapter-static` (fully prerendered)
- [Vite](https://vite.dev/) 7
- [Tailwind CSS](https://tailwindcss.com/) v4
- [TypeScript](https://www.typescriptlang.org/)
- [Bun](https://bun.sh/) as the package manager
- Icons via [`@lucide/svelte`](https://lucide.dev/), typography via Inter

## Development

```bash
bun install      # install dependencies
bun run dev      # dev server at http://localhost:5000
bun run check    # type-check
bun run build    # static build into ./build
bun run preview  # preview the production build
```

## Editing content

All site content lives in [`src/lib/data/`](src/lib/data/):

- [`profile.ts`](src/lib/data/profile.ts) — name, role, bio, social links, CV path
- [`projects.ts`](src/lib/data/projects.ts) — curated project cards
- [`skills.ts`](src/lib/data/skills.ts) — skill groups
- [`experience.ts`](src/lib/data/experience.ts) — work timeline

Replace [`static/cv.pdf`](static/cv.pdf) with your real CV. Update `favicon.svg` and the
placeholder experience dates as needed.

## Deployment

Pushing to `main` triggers [`.github/workflows/main.yml`](.github/workflows/main.yml): it
builds with Bun and deploys `build/` to the `gh-pages` branch via
[`github-pages-deploy-action`](https://github.com/JamesIves/github-pages-deploy-action).

**One-time setup:** in **Settings → Pages**, set the source to the **`gh-pages` branch** (root).
Because this is the root user site, it is served at `/` — no base-path rewrite is needed.
