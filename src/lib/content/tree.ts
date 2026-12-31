import { pathOf } from './collect';
import type { ContentNode, ContentPage } from './types';

/**
 * The path of the page a page sits under: the nearest ancestor that is a page
 * itself. A folder without an `index.md` has no page of its own, so the pages
 * inside it move up to the nearest ancestor that does — they are not dropped
 * from the menu just because their folder has no landing page. Everything ends
 * up under `/`, whether or not the home page exists.
 */
function parentPath(page: ContentPage, paths: Set<string>): string | null {
	if (page.segments.length === 0) return null;

	for (let depth = page.segments.length - 1; depth >= 1; depth--) {
		const path = pathOf(page.segments.slice(0, depth));
		if (paths.has(path)) return path;
	}

	return '/';
}

/**
 * A page's title: `meta.title`, or the file name when there is none. The page's
 * own heading and document title use this, so a page without frontmatter still
 * has a heading. Empty for a home page without a title, which has no file name
 * to fall back on.
 */
export function titleOf(page: ContentPage): string {
	return page.meta.title ?? page.segments[page.segments.length - 1] ?? '';
}

/**
 * The title a page shows in search results, the browser tab and shared links:
 * `meta.seoTitle`, or the title when there is none. Only the head tags use it;
 * the heading on the page stays `titleOf()`.
 */
export function seoTitleOf(page: ContentPage): string {
	return page.meta.seoTitle ?? titleOf(page);
}

/**
 * The short name a page goes by wherever it is listed — the menu, a section's
 * list, breadcrumbs: `meta.label`, or the title when there is none.
 */
export function labelOf(page: ContentPage): string {
	return page.meta.label ?? titleOf(page);
}

function compare(a: ContentNode, b: ContentNode): number {
	return (a.page.meta.order ?? 0) - (b.page.meta.order ?? 0) || a.label.localeCompare(b.label);
}

export type Tree = {
	/** The nodes directly under a page, by its `path`; `'/'` holds the top level. */
	children: Map<string, ContentNode[]>;
	/** Every page's node, by its `path`. */
	nodes: Map<string, ContentNode>;
	/** The `path` of the page each page sits under; `'/'` for the top level. */
	parents: Map<string, string>;
};

/** Every page under its parent, sorted by `order` and then by label. */
export function buildTree(pages: ContentPage[]): Tree {
	const paths = new Set(pages.map((page) => page.path));
	const nodes = new Map(
		pages.map((page) => [page.path, { page, label: labelOf(page), children: [] } as ContentNode])
	);
	const children = new Map<string, ContentNode[]>([['/', []]]);
	const parents = new Map<string, string>();

	for (const page of pages) {
		const parent = parentPath(page, paths);
		if (parent === null) continue;

		const siblings = children.get(parent) ?? [];

		siblings.push(nodes.get(page.path)!);
		children.set(parent, siblings);
		parents.set(page.path, parent);
	}

	// A node shares its list with the lookup, so sorting one sorts both.
	for (const [path, list] of children) {
		list.sort(compare);

		const node = nodes.get(path);
		if (node) node.children = list;
	}

	return { children, nodes, parents };
}

/**
 * The nodes without the pages that opt out with `menu: false`. A page that is
 * left out takes the pages under it along, so the menu never shows a child
 * whose parent is missing.
 */
export function menuOf(nodes: ContentNode[]): ContentNode[] {
	return nodes
		.filter((node) => node.page.meta.menu !== false)
		.map((node) => ({ ...node, children: menuOf(node.children) }));
}
