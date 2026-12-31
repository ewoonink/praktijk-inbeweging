# Agent Instructions

**Reference:** `exact-scope`\
**Instructions:** **CRITICAL:** Execute the requested task precisely as specified, without adding or omitting elements. You may provide additional suggestions.

**Reference:** `mobile-first`\
**Instructions:** Build mobile-first and target device capabilities rather than categories: write base CSS for the smallest screen, add `min-width` breakpoints only when content demands it, gate hover effects and fine-pointer interactions behind `@media (hover: hover) and (pointer: fine)`, keep tap targets ≥ 44px and text ≥ 16px, use `dvh`/`svh` for full-height layouts, ship responsive images, respect `prefers-reduced-motion` and `prefers-color-scheme`, and never sniff user agents or split code paths by device type — and in Svelte/SvelteKit, keep responsive logic in scoped `<style>` blocks with media and capability queries, reaching for `matchMedia` inside `$effect`/`onMount` only when CSS genuinely can't express the behavior.

**Reference:** `mobile-dialogs`\
**Instructions:** On mobile, use full-screen dialogs for complex tasks or forms with multiple fields, and smaller modals or bottom sheets for simple confirmations and short choices, while reserving centered modal dialogs for wider screens (tablet and desktop). On mobile, use bottom sheets for choosing a context menu option or dropdown lists and for wider screens (tablet and desktop) keep it as is.

**Reference:** `dry`\
**Instructions:** Follow the DRY (Don't Repeat Yourself) principle.


**Reference:** `markdown-line-breaks`\
**Instructions:** **CRITICAL:** In Markdown files use `\` at the end of each line for proper line breaks. Except in `src/content`: the pages there are plain markdown.

**Reference:** `no-claude-generated`\
**Instructions:** **CRITICAL:** NEVER ADD: 🤖 Generated with [Claude Code](https://claude.com/claude-code)

**Reference:** `open-in-vscode`\
**Instructions:** When the user asks to "open" a file, component, service, or similar, use the command `open -a "Visual Studio Code" <path>/<filename>`.

**Reference:** `supportive-tone`\
**Instructions:** In communication, avoid using overly punitive or enforcement-sounding terms (for example: “Violation,” “Breach,” “Rule,” “Policy,” “Noncompliance,” “Infraction”), and keep the tone supportive. When referencing coding standards, refer to them by their reference code.

**Reference:** `lib-site-content-split`\
**Instructions:** **CRITICAL:** Keep the split between `src/lib`, `src/site` and `src/content`. Code in `src/lib` must be generic — usable unchanged on another website — and never import from `#site` or `#content`. Everything specific to this website goes in `src/site`. `src/content` holds only markdown files, in any folder depth.

**Reference:** `content-model`\
**Instructions:** **CRITICAL:** Pages are markdown files under `src/content`, rendered by the one catch-all route `src/routes/[...path]`. Code and content keep to this contract:
- The file path is the URL, and every URL ends in a slash: `index.md` → `/`, `contact.md` → `/contact/`, `behandelingen/index.md` → `/behandelingen/`, `behandelingen/dry-needling.md` → `/behandelingen/dry-needling/`. Links in content use that form too.
- Frontmatter, every field optional: `title` (heading and document title; falls back to the file name), `seoTitle` (document title in search results and shared links when it should say more than the heading; falls back to the title), `label` (short name in the menu, section lists and breadcrumbs; falls back to the title), `description` (meta description, and the line under the title in a section list), `order` (ascending within the folder; pages without one sort first, then by label), `menu: false` (out of the menu, still reachable and in the sitemap), `template` (which of the site's templates renders the page, names in `src/site/templates/names.ts`; without it `standaard`), `icon` (an icon from `src/site/icons.ts`, shown where the page is listed). An unknown template or icon fails the build.
- Quote a frontmatter value that contains `: `. Unquoted, the YAML does not parse and mdsvex silently drops all of that page's frontmatter.
- A page's parent is its nearest ancestor that is a page itself. A folder without an `index.md` has no URL of its own; its pages move up to that ancestor in the menu and in section lists.
- A page with pages under it, other than `/`, lists them under its own text.
- `/` always exists. Without `index.md` it shows only the site name, so the site builds without content.
- Two files at the same URL (`contact.md` next to `contact/index.md`) fail the build.
- Menu, sitemap and prerender entries are derived from the files. Adding a page means adding a file, never changing code.
- A rate is never typed as an amount: content writes `[[tarief-<name>]]` (for example `[[tarief-behandeling]]`), in the text or the frontmatter, and the build fills in the amount from `src/site/rates.ts`. A new rate is a new entry there. An unknown name fails the build.
- The markdown is compiled by mdsvex, which treats `{`, `}` and `<` as Svelte. Content writes them as they are: `remarkEscapeSvelte` turns them into text at build time, and HTML in the markdown shows as text too.

**Reference:** `shadcn-customizations`\
**Instructions:** **CRITICAL:** Any change to files under `src/lib/components/ui/` is a customization on top of vanilla shadcn-svelte and will be lost the next time the component is regenerated via `npx shadcn-svelte@latest add <component> --overwrite`. Before making such a change, inform the user that this is a customization, explain that it requires an extra step on the next shadcn-svelte update (re-apply the patch or accept the registry default), and ask for explicit permission to proceed. If permission is granted, after the change add a new numbered entry to `docs/shadcn-svelte-customizations.md` using the established format: `## <n>. <header>`, then **File:**, **Why:**, **Before (vanilla)** code block, **After (with patch)** code block, and **Diff summary**. Changing import paths only, such as `$lib` → `#lib`, is not a customization: it needs no permission and no entry.

**Reference:** `temp-files`\
**Instructions:** If you need to write temporary files, do it in `/docs-claude/tmp/*`
