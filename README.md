# honsda Portfolio

Personal portfolio built with Astro, Svelte, and Tailwind CSS. Served at `https://honsda.github.io/portfolio/`.

## Structure

- `src/pages/index.astro` — single-page composition
- `src/components/` — Astro sections + Svelte islands (cursor, leaves, marquee, stack CLI, project cards)
- `src/data/site.ts` — shared contact links and email
- `src/lib/clipboard.ts` — click-to-copy email & Discord username behavior
- `public/assets/` — insignia and ink mountain artwork

## Development

```sh
npm install
npm run dev     # local dev server
npm run build   # static build to ./dist
npm run preview # preview the production build
```

## Deployment

`astro.config.mjs` sets `site: 'https://honsda.github.io'` and `base: '/portfolio'`. Pushes to `main` build and deploy `dist/` through the GitHub Pages workflow in `.github/workflows/deploy.yml`.
