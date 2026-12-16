# Theme values

This project's part of the `crew:bootstrap` skill (from the [crew](https://github.com/anujalamahewa/crew) plugin): its own theme values, components, motion and allowed exceptions. UI findings left for later go in the workspace backlog (`backlog.md` in the folder above this repo). Everything else is the skill's shared theme (type scale, buttons, corners, cards, shadows, spacing, status colours), in `src/styles/_crew-*.scss`. Where this file and the skill differ, this file wins. The values live in `src/app/globals.scss`; change a value there and here together.

## Setup

- `layout.tsx` renders the sticky `<SiteHeader />`, then `<main id="content" className="flex-grow-1">` (each page and section brings its own `.container`), then `<SiteFooter />`, then `<Snow groundId="site-footer" />`.
- Poppins 400/600/700 is self-hosted by `next/font` in `layout.tsx`; `globals.scss` names `"Poppins"` as the only font.
- `data-bs-theme` follows the system setting, set before first paint by an inline script in `layout.tsx`. There is no theme toggle.
- `viewport-fit=cover`; the shared `.container` rule keeps gutters clear of the notch through `env(safe-area-inset-*)`, the header pads its top for the status bar, and `html` adds scroll padding so anchors clear the sticky header.
- `npm run lint:repo` (`scripts/repo/check-repo.mjs`) fails on a raw font size and on a form field under 16px.

## Typography

The shared scale. Weights: 700 for headings, 600 for buttons, labels and lead-ins, 400 for body text.

## Colours

A placeholder palette for a new project to replace: pale blue tints on white, with a brighter link blue in dark mode.

| Role           | Light     | Dark      | Bootstrap class / variable                    |
| -------------- | --------- | --------- | --------------------------------------------- |
| Primary        | `#0b6db7` | `#0b6db7` | `btn-primary`, `$primary`                     |
| Links          | `#0a6cb4` | `#82c7f0` | `--bs-link-color`                             |
| Page           | `#f5f9fc` | `#0b131c` | `bg-body-tertiary`, `--bs-tertiary-bg`        |
| Surface        | `#ffffff` | `#121c28` | `bg-body`, `--bs-body-bg` (cards, navbar)     |
| Border         | `#dbe5ef` | `#263547` | `border`, `--bs-border-color`                 |
| Text           | `#16202c` | `#e8eef5` | `text-body`, `--bs-body-color`                |
| Secondary text | `#4f6172` | `#a2b2c1` | `text-body-secondary`, `--bs-secondary-color` |

Every colour lives in `globals.scss`. Modules use Bootstrap's `--bs-*` variables, never a hex value. A colour Bootstrap has no variable for becomes an `--app-*` token there, light and dark.

Hover, active and focus colours are derived from these by Bootstrap. Status colours are the shared ones. The link-preview image (`src/app/og.jpg/route.tsx`) can't read CSS, so it repeats navy `#0a1d33` and blue `#0b6db7` there; keep them in step with this palette.

## Layout

- Shared 1200px container, 12-column Bootstrap grid for page rows; content inside a section is usually a single `.container`.
- The header is the site name plus the links in `site.nav` on every screen size, with no phone menu; the footer has the copyright and the designer credit.
- The footer sits at the bottom of short pages (`body` is a flex column, `main` grows) and is the ground the December snow settles on. Its bottom padding is `max(2rem, env(safe-area-inset-bottom))`, enough for the pile without a gap on phones.

## Components

Shared components in `src/components/` to reuse before writing markup (rule 2):

- `<SiteHeader>`: the sticky navbar, the site name, the active-page link with an animated underline, and the page's scroll-progress line at its bottom edge.
- `<SiteFooter>`: the copyright and the credit link; `id="site-footer"` is the snow ground.
- `<Snow>`: crew's shared December snow (copied unchanged from the plugin's templates). The canvas is fixed over the page, off for reduced motion, and piles on the footer.
- No icons yet: add inline SVGs with `currentColor` in `src/components/icons/icons.tsx` the first time a page needs one.

## Motion

- `src/components/motion/motion.tsx` exports `MotionProvider` (`LazyMotion` strict + reduced motion) and `<Reveal>` (fade, rise and slightly grow when it enters the viewport; `delay` staggers a list). Use `m.*`, never `motion.*`.
- The header's bottom line fills with page scroll progress (`useScroll` + `useSpring`).
- All motion switches off or shows its finished state for reduced motion; revealed content is shown at once.
- `<Snow>` animates on its own canvas and turns itself off for reduced motion.
- No View Transitions are set up.

## Allowed exceptions

Rule breaks that are on purpose, so reviews don't report them:

- `viewport.themeColor` in `layout.tsx` (rule 5: no CSS variables there).
- `src/app/og.jpg/route.tsx` uses literal colours and pixel font sizes because it draws an image, not CSS (marked with `check-repo: raw font sizes allowed`).
- The snow canvas sits at `z-index: 1020`, above the page and under the sticky header (1030), and lets taps through.
