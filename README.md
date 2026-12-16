# imcrack.me

Portfolio of **crack**, software engineer. Mostly backend, with React, Rust,
Python and some frontend. Open to remote roles and freelance work.

Live at [imcrack.me](https://imcrack.me).

## Stack

Next.js, React, TypeScript and Tailwind CSS. Content lives in
`src/content/` (`site.ts`, `projects.ts`, `work.ts`, `posts/`), so updating
the page means editing those files and dropping screenshots in
`public/projects/`. Adding a project is one entry in `projects.ts` plus a
16:9 WebP screenshot; the home stack and `/projects` page pick it up.

Layout: sticky left column (header, intro, elsewhere links) beside a
scrolling project column on desktop, stacked on mobile. Top-right controls
switch theme (light / blueprint / dark), plain-text mode and classic
single-column layout — keys `T`, `R` and `L`. Preferences persist.

## Develop

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # production build (static export to out/)
pnpm lint
```

## Deploy

The build is a static export (`output: 'export'` in `next.config.ts`).
Pushing to `main` deploys `out/` to GitHub Pages via
`.github/workflows/deploy.yml`; `public/CNAME` carries the custom domain.
Blog routes are parked in `src/app/_blog/` until the first post exists —
rename that folder back to `blog` and add the post to
`src/content/posts/index.ts` to bring the blog back.

## Credit

Built on the [atelier](https://github.com/Nexvyn/atelier) base structure by
Nexvyn, used under the MIT License. See `LICENSE`.

Footer pond animation by [Nexvyn](https://nexvyn.dev), used with permission.
