import type { ContentPage, MarkdownModule } from './types';

/**
 * The path a page is known by internally, whatever its public URL looks like:
 * the segments joined, with a leading `/` and no trailing one.
 */
export function pathOf(segments: string[]): string {
	return `/${segments.join('/')}`;
}

/** Normalises a URL to `pathOf` form, so lookups work with or without a trailing slash. */
export function normalizePath(url: string): string {
	return url.length > 1 ? url.replace(/\/+$/, '') : url;
}

export type CollectOptions = {
	/**
	 * End every URL except `/` with a slash, e.g. `/contact/`. Set this to match
	 * the site's SvelteKit `trailingSlash` option, so links, the menu and the
	 * sitemap point at the URL the page is actually served at.
	 */
	trailingSlash?: boolean;
};

/**
 * Turns the markdown modules of a content folder into pages, deriving each URL
 * from the file's path:
 *
 *   index.md                     → /
 *   contact.md                   → /contact
 *   behandelingen/index.md       → /behandelingen
 *   behandelingen/dry-needling.md → /behandelingen/dry-needling
 *
 * (with `trailingSlash`, every URL but `/` ends in a slash).
 *
 * `root` is the prefix the glob keys start with, e.g. `/src/content/`.
 *
 * Two files that end up at the same URL — `contact.md` next to
 * `contact/index.md` — throw. The site is prerendered, so that fails the build
 * instead of one of the two pages quietly disappearing.
 */
export function collectPages(
	modules: Record<string, MarkdownModule>,
	root: string,
	{ trailingSlash = false }: CollectOptions = {}
): ContentPage[] {
	const prefix = root.endsWith('/') ? root : `${root}/`;
	const pages = new Map<string, ContentPage>();

	for (const [key, module] of Object.entries(modules)) {
		if (!key.startsWith(prefix)) {
			throw new Error(`Markdown file "${key}" is not under the content root "${prefix}"`);
		}

		const file = key.slice(prefix.length);
		const segments = file.replace(/\.md$/, '').split('/');

		if (segments[segments.length - 1] === 'index') segments.pop();

		const path = pathOf(segments);
		const existing = pages.get(path);

		if (existing) {
			throw new Error(`"${existing.file}" and "${file}" both map to the URL ${path}`);
		}

		pages.set(path, {
			file,
			segments,
			path,
			url: trailingSlash && segments.length > 0 ? `${path}/` : path,
			meta: module.metadata ?? {},
			component: module.default
		});
	}

	return [...pages.values()];
}
