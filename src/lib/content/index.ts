/**
 * Markdown pages, from files to URLs, menu and sitemap.
 *
 * A site passes in the modules of its own content folder — the `import.meta.glob`
 * call has to live in the site, because Vite only accepts a literal pattern
 * there — and gets back everything the routes need. Adding a page means adding
 * a file; nothing here or in the routes needs to change.
 *
 * mdsvex compiles each file into a Svelte component at build time, so the text
 * ends up in the prerendered HTML — no runtime markdown parsing, and search
 * engines see it.
 */

import { collectPages, normalizePath, type CollectOptions } from './collect';
import { buildTree, menuOf } from './tree';

export { labelOf, seoTitleOf, titleOf } from './tree';
import type { ContentNode, ContentPage, MarkdownModule } from './types';

export type { CollectOptions as ContentOptions } from './collect';
export type { ContentNode, ContentPage, MarkdownModule, PageMeta } from './types';

export type Content = {
	/** Every page, in no particular order. */
	pages: ContentPage[];
	/**
	 * The page at a URL, e.g. `/behandelingen` or `/behandelingen/`;
	 * `undefined` when there is none.
	 */
	findPage(url: string): ContentPage | undefined;
	/** The pages directly under a URL, sorted, `menu: false` included. */
	childrenOf(url: string): ContentNode[];
	/**
	 * The pages a page sits under, from the top level down: what a breadcrumb
	 * shows between the home page and the page itself. Neither of those two is
	 * included, so a top-level page has none.
	 */
	ancestorsOf(url: string): ContentNode[];
	/** The top level of the menu, nested, without the `menu: false` pages. */
	menu: ContentNode[];
};

export function createContent(
	modules: Record<string, MarkdownModule>,
	root: string,
	options?: CollectOptions
): Content {
	const pages = collectPages(modules, root, options);
	const byPath = new Map(pages.map((page) => [page.path, page]));
	const tree = buildTree(pages);

	function ancestorsOf(url: string): ContentNode[] {
		const trail: ContentNode[] = [];

		for (
			let path = tree.parents.get(normalizePath(url));
			path && path !== '/';
			path = tree.parents.get(path)
		) {
			trail.unshift(tree.nodes.get(path)!);
		}

		return trail;
	}

	// Lookups accept a URL with or without a trailing slash: the route passes
	// one, a link may carry the other.
	return {
		pages,
		findPage: (url) => byPath.get(normalizePath(url)),
		childrenOf: (url) => tree.children.get(normalizePath(url)) ?? [],
		ancestorsOf,
		menu: menuOf(tree.children.get('/') ?? [])
	};
}
