# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**CRITICAL:** Always follow the instructions in these files. They take precedence over patterns found in this codebase:
- @docs/agent-instructions-seo-and-ai-agents.md
- @docs/agent-instructions-general.md

## Project Overview

Website of `Praktijk in Beweging` (`praktijk-inbeweging.nl`), Esther Woonink's practice for haptotherapy, physiotherapy and manual therapy (haptotherapie, fysiotherapie en manuele therapie). It is one page that welcomes visitors and sends them on to her two websites: `www.estherwoonink.nl` for haptotherapy and `fysiotherapie-manueletherapie-inbeweging.nl` for physiotherapy and manual therapy. It should be found by search engines and AI agents alike.

Every page is a markdown file under `src/content`; the file path is the URL. One catch-all route renders them all, and the sitemap follows from the files.

The site is one page, `src/content/index.md`, without a menu. That page has the template `welkom`. The templates, icons and rates for other pages are still there but unused. The practice's details are in `src/site/practice.ts`.

## Technology Stack

- **Framework:** SvelteKit 3 with Svelte 5 (runes mode forced in the `sveltekit()` plugin options in `vite.config.ts`)
- **Runtime:** Node 22 (`.nvmrc`, and `NODE_VERSION` in `netlify.toml`); SvelteKit 3 needs 22.17 or later, and `.npmrc` sets `engine-strict=true`
- **Language:** TypeScript
- **Bundler / dev server:** Vite 8
- **Markdown:** `mdsvex` — `.md` is a Svelte component extension, compiled at build time
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + `tw-animate-css`; the site's own layout and typography are scoped `<style>` blocks over CSS custom properties, not utilities
- **UI components:** shadcn-svelte (registry in `components.json`, base color `neutral`), `@lucide/svelte`, `clsx`, `tailwind-merge`, `svelte-sonner` (toasts) and `mode-watcher` (light/dark), both mounted in `src/routes/+layout.svelte`; Only `sonner` is in the repo; add another with `npx shadcn-svelte@latest add <component>`, which also installs the packages it needs
- **Adapter:** `@sveltejs/adapter-static` 4 — fully static, hosted on Netlify (`netlify.toml`)
- **Tooling:** Prettier (+ svelte and tailwind plugins), `svelte-check`
- **Package manager:** npm

## Repo Structure

```
.
├── vite.config.ts             # sveltekit() options: adapter-static, runes mode, mdsvex;
│                              # injects __COMMIT_ID__
├── netlify.toml               # build command, publish dir `build`, Node version
├── components.json            # shadcn-svelte config (aliases, registry)
├── package.json               # "imports": the #lib, #site and #content subpath imports
├── docs/
│   ├── agent-instructions-*.md        # CRITICAL — see top of file
│   └── shadcn-svelte-customizations.md
├── static/                    # served as-is: favicon.svg and .png
└── src/
    ├── app.html, app.css, app.d.ts
    ├── content/               # ONLY markdown pages, in any folder depth
    ├── site/                  # everything specific to this website
    │   ├── site.ts            # SiteConfig values: name, url, lang, locale, description
    │   ├── practice.ts        # name, address, phone, e-mail, MijnDiad environment, registrations
    │   ├── rates.ts           # the rates, filled into pages as [[tarief-<name>]]
    │   ├── content.ts         # the import.meta.glob over src/content; checks template and icon
    │   ├── icons.ts           # the icons a page can name in its frontmatter
    │   ├── icons/             # icons drawn for this site, in Lucide's line style
    │   ├── structured-data.ts # site-wide JSON-LD: WebSite and Physiotherapy
    │   ├── theme.css          # this site's colour values, with the candidate palettes
    │   ├── layout.css         # gutter, header width, text column
    │   ├── typography.css     # text sizes and spaces: headings, paragraphs, running text
    │   ├── assets/            # the logo and Esther's photo; imported, so Vite fingerprints them
    │   ├── templates/         # Standard, Home, Contact, About, Booking,
    │   │                      # Welcome; names.ts, index.ts (registry)
    │   └── components/        # SiteHeader, SiteFooter, Logo, BookingButton,
    │                          # PageCards, CtaBlock, PaletteSwitcher
    ├── lib/                   # ONLY generic code, reusable on any site
    │   ├── components/        # Page, Prose, Seo, JsonLd, Breadcrumbs, MijnDiadScheduler
    │   │   └── ui/            # shadcn-svelte primitives — see the customizations register
    │   ├── content/           # markdown → pages, tree, menu; remark plugins, placeholders
    │   ├── styles/base.css    # variants, base layer, token names → Tailwind
    │   ├── styles/typography.css # how text looks: headings, p, links, lists, quotes, code, tables
    │   ├── site-config.ts     # SiteConfig type, context, absoluteUrl()
    │   ├── utils.ts
    │   └── index.ts
    └── routes/
        ├── +layout.svelte, +layout.ts   # the shell; prerender = true
        ├── [...path]/                   # renders every page in src/content
        ├── sitemap.xml/
        └── robots.txt/
```

## Common Commands

```bash
npm install
npm run dev        # Vite dev server on http://localhost:5173
npm run check      # svelte-kit sync + svelte-check (type check)
npm run build      # production build; prerenders every page
npm run preview    # preview the build
npm run lint       # prettier --check
npm run format     # prettier --write
```

No test runner is configured. `npm run check` and `npm run build` are the gates: because every route is prerendered, a broken link, a bad URL or two files at the same URL fail the build. Netlify runs the same `npm run build` on every push to `main`; a failed build leaves the live site on the previous version.

## Architecture

### Content is markdown

The rules for pages — file path to URL, frontmatter, menu, section lists — are agent instruction `content-model`. This section covers only how the code implements them.

`.md` is registered as a Svelte extension and preprocessed by mdsvex, so a markdown file *is* a component. `src/site/content.ts` globs `/src/content/**/*.md` and hands the modules to `createContent()` from `#lib/content/index.ts`, which returns the pages, a lookup by URL, the children and the ancestors of a URL, and the menu. `content.ts` then checks every page's `template` and `icon` against the names the site knows, so a typo fails the build with the file name. The glob lives in `#site` because Vite only accepts a literal pattern. Before mdsvex, `preprocessPlaceholders()` from `#lib/content/preprocess-placeholders.js` replaces `[[tarief-<name>]]` in the raw file, frontmatter included, with the amount from `#site/rates.ts` (wired up in `vite.config.ts`), so a rate is written down once; an unknown name fails the build. The `remarkTrailingBackslash` plugin only strips a `\` at the end of a paragraph; it stays so `#lib` remains interchangeable with the hermanfransen-nl site. `remarkEscapeSvelte` writes `{`, `}` and `<` in the text as entities, so they are shown as text instead of failing the build; HTML in the markdown shows as text too. `remarkFollowedLinks` takes the `rel="nofollow"` that mdsvex puts on every external link off the links to Esther's own sites (`practice.therapist.website` and the site for physiotherapy and manual therapy). `remarkLinkIcons` puts an icon in front of a link to one of those sites when it stands alone in a list item, as on the welcome page; which site gets which icon is set in `vite.config.ts`.

### Routing

`src/routes/[...path]` is the one page route. `+page.ts` lists every content URL in `entries()` for the prerender and 404s an unknown URL; the compiled component cannot travel through `load`, so `+page.svelte` looks the page up by URL itself and hands it to the template the page names (`templateOf()` in `#site/templates/index.ts`).

`sitemap.xml` and `robots.txt` are generated from the content and `#site/site.ts`, so the domain is written down once.

### Site details reach generic components through context

`#lib/site-config.ts` defines the `SiteConfig` type and a `setSiteConfig`/`getSiteConfig` pair. The root layout calls `setSiteConfig(site)` once; `<Seo />` and `<Breadcrumbs />` read it with `getSiteConfig()`. That is how `#lib` stays free of imports from `#site`. The root layout also emits the site-wide JSON-LD from `#site/structured-data.ts`: `WebSite` and the practice as `Physiotherapy`, built from `practice.ts` like the footer and the contact page, so the name, address and phone number are the same everywhere. `<html lang>` is the one site detail outside `src/site`: it is fixed in `src/app.html`.

### Layout

`SiteHeader` (wordmark, appointment button; sticky at the top of the screen at every width), `<main>`, `SiteFooter` (practice, registrations), in a column that keeps the footer at the bottom of the screen, with a skip link before it. `Page.svelte` provides the head tags, an optional slot above the heading, the heading and the reading column; `Prose.svelte` wraps a compiled markdown body in `.prose` and has no styling of its own.

### Typography

How text looks is in one file, `#lib/styles/typography.css`, in the base layer: headings, paragraphs, links, `strong`/`em`, quotes, rules, code and tables everywhere they appear, and inside `.prose` (running text) the space between blocks and the bullets and numbers of lists — those stay inside running text because menus, cards and breadcrumbs are lists that lay themselves out. The sizes and spaces it reads (`--heading-1-size`, `--text-size`, `--text-leading`, `--text-space`, …) are set in `src/site/typography.css`. Every `h1`, `h2` and `h3` is the same size wherever it is. A paragraph takes its colour from where it is (the body's text colour, or a quieter footer or quote). A component that deliberately differs says so in its own scoped style, which wins over the base layer, with a comment that starts with `Deviation`: the home page's band and section headings, the appointment band, the cards on the contact page and the space under an h2 in its text, the footer (its text, and its links at line height instead of 44px apart) and the welcome page. Otherwise components only place text (margins, `nowrap`); they do not restyle it.

The templates in `src/site/templates/`: `standaard` (heading, text, the pages under it as `PageCards`, breadcrumbs and sibling pages below the top level, `CtaBlock`), `home` (a band with heading, the page's quote and introduction and the appointment button, then every top-level section with its pages as balls), `contact` (appointment, address, a Google Maps embed, then the page's text), `over-mij` (Esther's photo at the top right, imported from `src/site/assets` with its dimensions, then the page's text and `CtaBlock`) and `afspraak` (heading, the page's text if any, then the MijnDiad appointment widget and the phone number and e-mail address; no page uses it now) and `welkom` (the one page there is now: logo as heading, photo, text and address; the root layout leaves out the header and footer on a page with this template). The widget is `MijnDiadScheduler` in `#lib`: it loads MijnDiad's script after mount, on that page only, and restarts the widget through `window.mdSchedulerStarter` when SvelteKit navigates back to the page without a reload; `practice.mijnDiadEnvironment` is its `data-env`. Every appointment button is `BookingButton`, which links to the practice's online agenda at MijnDiad, on the subdomain `practice.mijnDiadEnvironment`. The logo is `src/site/assets/logo-esther.svg`, and `logo-esther-stacked.svg` with the tagline on two lines for a phone and the header, shown by `Logo`; the favicon is `static/favicon.svg`, with the same drawing as `static/favicon.png` for Google, which is also the `logo` in the structured data.

### Theming

`src/lib/styles/base.css` fixes the token *names* and maps them to Tailwind utilities; `src/site/theme.css` gives them their values, light in `:root` and dark in `.dark` (`mode-watcher` puts `.dark` on `<html>`). Every token is computed from five numbers: a green (lightness, hue, chroma) and a second colour (hue, chroma). Visitors see the palette whose block also carries `:root`; the other blocks stay as alternatives, selected by `data-palette` on `<html>`. `PaletteSwitcher` sets that attribute to preview them on the real pages: it opens with `?kleuren` (or `?kleuren=<palette>`), stays for the browser tab and closes with its × button; visitors never see it. It stays in the site for good. A new palette is a block in `theme.css` plus an entry in the switcher's list. No colour is defined anywhere else.

### Rendering

The site is fully static (SSG): `src/routes/+layout.ts` sets `prerender = true` for every page (`sitemap.xml` and `robots.txt` set it themselves, because layout options do not reach `+server.ts`), and `adapter-static` writes the result to `build/`, which Netlify publishes as is — no functions. `strict` is on, so a route that cannot be prerendered fails the build; making one dynamic means leaving SSG and switching adapters.

`+layout.ts` also sets `trailingSlash = 'always'`: every page is written as `<path>/index.html` and served at `<path>/`, which Netlify does without configuration. `src/site/content.ts` passes `trailingSlash: true` to `createContent()` so links, the sitemap and the canonical URLs use the same form. The two settings have to change together.

Unknown URLs get `build/404.html` (the adapter's `fallback`), which Netlify serves automatically for any path it cannot find.

Only the build for the site's own domain may be indexed. Netlify passes `CONTEXT` and `URL` to the build; `vite.config.ts` hands them in as `__DEPLOY__`, and `isIndexable()` in `#lib/deploy.ts` sets `site.indexable`. A local build and a production build on the domain in `site.ts` are indexable; a `*.netlify.app` address, deploy previews and branch deploys get `noindex` on every page from `<Seo />`. A production build on any other domain fails, because `site.ts` and Netlify's primary domain disagree. Netlify does not rebuild when the domain changes: after making the real domain primary, trigger a new deploy, or the pages keep their `noindex`.

## Conventions

- Svelte 5 runes mode is enforced for all project code (not `node_modules`); use `$state`, `$derived`, `$effect`, `$props`.
- `src/lib`, `src/site` and `src/content` are imported through the `#lib`, `#site` and `#content` subpath imports (`package.json` `"imports"`), not `$lib` or `kit.alias`: SvelteKit 3 no longer provides `$lib` and deprecates `alias`. Imports carry their file extension: `#lib/utils.js`, `#site/site.ts`.
- shadcn-svelte aliases (see `components.json`): `#lib`, `#lib/utils`, `#lib/components`, `#lib/components/ui`, `#lib/hooks`. The CLI (1.6+) then generates `#lib/…` imports itself.
- The site is in Dutch: user-facing strings, page content and `<html lang="nl">`. Do not add translation scaffolding.
- Code, types, identifiers and comments are English.
- Comments in this codebase explain *why*, often at length. Match that register rather than adding restating one-liners.
- Anything under `src/lib/components/ui/` is vendored shadcn-svelte. Changing it is a customization — see agent instruction `shadcn-customizations` and the register in `docs/shadcn-svelte-customizations.md`.
