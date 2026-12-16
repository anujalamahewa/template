# CLAUDE.md

## What this is

The starting point for a new website: one "Hello, template" page with the shared header, footer, theme, checks and the crew plugin already set up. Next.js, statically exported for Cloudflare Pages. There is no data, API, database or sign-in. This repository is checked by CI but never deployed.

## Starting a new project from this

1. Copy the tracked files into the new repo (`git archive HEAD | tar -x -C ../<new>`), never `.dev.vars`.
2. Set the name in `package.json` (then `npm install`) and `wrangler.toml`; the name, description, URL, pages and `alt` in `src/lib/site.ts`.
3. Pick a free port from crew's README ("Local ports") and set it in `package.json` (`dev`), `e2e/project.ts` (`PORT`) and this file; add the project to that table.
4. Replace the palette in `src/app/globals.scss` and `.claude/theme.md`, the icon (`src/app/icon.svg`), and the literal colours in `src/app/layout.tsx` (`themeColor`) and `src/app/og.jpg/route.tsx`.
5. Write the pages, and what each must contain in `scripts/smoke/site.json`.
6. Create the Cloudflare Pages project with the same name as the GitHub repository, and add the repo secrets (Deployment below), before the first push to `main`.
7. `npm run crew` (installs the crew plugin for the new folder, syncs its templates, runs the gate), then rewrite this file for the project and delete this section.

The workspace's `update-all.ps1` needs no entry: it picks up every folder beside it with a `package.json` and a git repo.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript 7. `output: "export"`, so no server code: no route handlers, server actions, middleware or `next.config` headers. `public/_headers` supplies the Cloudflare Pages headers. The one route handler, `src/app/og.jpg/route.tsx`, is `force-static` and only runs at build time.
- Bootstrap 5.3 compiled from Sass in `src/app/globals.scss`. Use Bootstrap classes, not custom CSS; a page's own styles go in a CSS Module next to it. No Tailwind. For any UI work, use the crew `bootstrap` skill (rules, motion, design; light and dark mode); this project's values, components and exceptions are in `.claude/theme.md`.
- Motion (`motion`) through `src/components/motion/motion.tsx` (`m.*` only). Design phone-first (visitors use iPhone/iPad).
- Images: plain `<img>` elements from `public/images/` (the static export uses `images.unoptimized`, so `next/image` adds little). Always set `width`, `height`, `alt` and, below the fold, `loading="lazy"`.
- The site name, description, URL and page links live in `src/lib/site.ts`; page copy lives in the page files.
- Link previews (WhatsApp, iMessage, Slack) use `pageMetadata()` in `src/lib/metadata.ts`: title, description, page URL and the shared `/og.jpg` image. The image is drawn at build time by `src/app/og.jpg/route.tsx` and converted to a small JPEG for WhatsApp.

## Commands

```bash
npm run dev           # next dev on http://127.0.0.1:8796
npm run build         # static export to out/
npm run format        # prettier --write
npm run typecheck     # tsc
npm run lint          # oxlint (warnings fail) + knip + scripts/repo/check-repo.mjs
npm run smoke         # serve out/ with wrangler pages dev and check it (after a build)
npm run e2e           # Playwright: every page, every device, light and dark (after a build)
npm run check         # audit, format check, typecheck, lint, build, smoke. Must pass before any push.
```

## Checks

- **Gate:** `npm run check`. It runs `npm audit`, `prettier --check`, `tsc`, `oxlint`, `knip`, the repo check, `next build` and the smoke test. Must pass before any push.
- **Repo check** (`npm run lint:repo`): empty files/folders, empty config values, CSS Modules with missing or unused classes, raw font sizes in modules/inline styles, and form fields under 16px. Use `var(--font-size-*)` tokens, never a raw size. The OG image route is the one exception and says so in a comment.
- **crew's templates:** `e2e/` (except `project.ts`), `playwright.config.ts`, `scripts/repo/`, `scripts/smoke/site.mjs`, `src/styles/_crew-*.scss`, `src/components/snow/` and `.claude/hooks/check-crew.mjs` are copied unchanged from the crew plugin. Never edit the copies: change crew, then `npm run update:crew`, which copies them again.
- **Smoke test:** every page in `out/` answers 200 as HTML with exactly one `<h1>`, every file a page links answers, and every file in `public/` answers without being served as an HTML page. The generated `/og.jpg` is a top-level file, so it is checked too. Project-specific expectations are in `scripts/smoke/site.json`.
- **Screenshots** (manual): `npm run e2e` writes `e2e-screenshots-latest/<device>/`, and replaces a page's local copy (gitignored) only when its layout changed. Run it after layout changes and review the before/after pairs.

## Crew

The `crew:*` agents and skills come from the [crew](https://github.com/anujalamahewa/crew) plugin, enabled in `.claude/settings.json`. If they're missing, run `npm run update:crew` to install it; don't recreate them here.

## Pages

- `/` (`src/app/page.tsx`): the "Hello, template" heading and one line.
- Shared header: the site name plus the links in `site.nav`, the active one marked with `aria-current`, and a scroll-progress line along its bottom edge. Shared footer: copyright, the credit link, and `id="site-footer"` as the snow ground.
- **Not in search, on purpose** (the owner's decision; crew's `seo` skill): `noindex` in `public/_headers` and the root metadata, `src/app/robots.ts` turns other crawlers away, and there is no sitemap, canonical or JSON-LD. Never add SEO. The smoke test checks the meta tag.

## Motion

- Page-level: `<Reveal>` (Motion) fades, rises and slightly grows content when it enters the viewport, so sections animate as the visitor scrolls.
- Header: the bottom line fills with page scroll progress.
- All motion respects `prefers-reduced-motion`: animations stop and revealed content is shown immediately. Keep new motion under the same rule.

## Snow

`<Snow groundId="site-footer" />` is crew's shared component, rendered after the footer. It snows only in December (the visitor's local time), is off for reduced motion, and piles on the footer's bottom edge. The footer keeps enough bottom padding for the pile; keep `id="site-footer"` if the footer markup changes.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: `npm ci`, then `npm run check` (which builds). The deploy step, `wrangler pages deploy out`, is skipped in the repository named `template`. In a project made from it, the step deploys to the Pages project with the repository's name and needs the repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. `wrangler.toml` names the project and `out/` for local smoke/e2e runs. Never deploy by hand.

## Gotchas

- **One `<h1>` per page.** Section titles are `<h2>`, card titles `<h3>`.
- **Link previews:** `pageMetadata()` sets Open Graph and Twitter tags, and the image must stay `/og.jpg` at 1200×630 and small enough for WhatsApp (the route compresses it with sharp). WhatsApp caches previews: if the card changes and an old preview persists, share a fresh URL or wait for its cache to expire.
- **Theme:** light/dark follows the system, set on `<html data-bs-theme>` before first paint by an inline script in `layout.tsx`; `suppressHydrationWarning` is required. Add new colours to `globals.scss` and `.claude/theme.md`, not to modules. The OG image repeats the palette because it can't read CSS.
- **iPhone safe areas:** `viewport-fit=cover` is on, so the header pads its top with `env(safe-area-inset-top)`, `html` has matching scroll padding, and the footer's bottom padding is at least `env(safe-area-inset-bottom)`. Keep this when changing those bars.
- **Poppins:** `next/font` self-hosts 400/600/700; the font stack in `_crew-variables.scss` names `"Poppins"`. Don't use `--font-poppins` for Bootstrap's family (Turbopack adds an Arial fallback to it).
- **No Bootstrap JavaScript**: the header is plain React and CSS; there is no menu to initialise.
- **`.dev.vars`** (local secrets) is gitignored; never print or commit it. The template has none and needs none.
- **Next.js 16 docs:** this version differs from older Next.js. Read `node_modules/next/dist/docs/` before changing App Router APIs.

## Git workflow

- Work on `main` only. Never create branches, PRs or worktree branches.
- Once `npm run check` passes, commit and push straight to `main` without asking.
- Stage files by name. Never commit `out/`, `.next/`, `node_modules/`, `.dev.vars`, secrets, screenshots or test output. Never force-push or skip hooks.
- If `main` is behind `origin/main`, rebase and re-run the checks.
