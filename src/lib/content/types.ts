import type { Component } from 'svelte';

/**
 * Frontmatter of a markdown page. Every field is optional, so the schema a CMS
 * has to fill in stays small and a bare markdown file is already a valid page.
 */
export type PageMeta = {
	/** Heading and document title. Falls back to the file name. */
	title?: string;
	/**
	 * Document title for search results and shared links, when it should say
	 * more than the heading. Falls back to the title. It exists because a short
	 * heading ("Fysiotherapie") reads well on the page but tells a searcher
	 * little; the search result can then carry the longer title.
	 */
	seoTitle?: string;
	/**
	 * Short name for the menu, section lists and breadcrumbs. Falls back to the
	 * title. It exists because a title that works as a heading and in search
	 * results ("Manuele therapie Van der Bijl op IJburg") is usually too long
	 * for a menu.
	 */
	label?: string;
	/** Meta description, and the line under the title in a section's list. */
	description?: string;
	/** Sort order within its folder, ascending. Pages without one sort first. */
	order?: number;
	/** `false` keeps the page out of the menu. It stays reachable and in the sitemap. */
	menu?: boolean;
	/**
	 * Which of the site's templates renders the page. The names are the site's
	 * own; without one the site uses its default template.
	 */
	template?: string;
	/** Name of an icon from the site's icon set, shown where the page is listed. */
	icon?: string;
};

/**
 * What `import.meta.glob(..., { eager: true })` yields per markdown file once
 * mdsvex has compiled it. `metadata` is only exported when the file has
 * frontmatter.
 */
export type MarkdownModule = {
	default: Component;
	metadata?: PageMeta;
};

export type ContentPage = {
	/** Path relative to the content root, e.g. `behandelingen/index.md`. */
	file: string;
	/** URL segments, e.g. `['behandelingen']`; empty for the home page. */
	segments: string[];
	/**
	 * How the page is known internally: `/behandelingen`, never a trailing slash.
	 * `/` for the home page.
	 */
	path: string;
	/**
	 * The page's public URL, used for links, the menu and the sitemap:
	 * `/behandelingen`, or `/behandelingen/` when the site uses trailing slashes.
	 */
	url: string;
	/** Frontmatter; an empty object when the file has none. */
	meta: PageMeta;
	/** The markdown body, compiled to a component. */
	component: Component;
};

/** A page with the pages under it, as the menu and a section's list show them. */
export type ContentNode = {
	page: ContentPage;
	/** `meta.label`, else `meta.title`, else the last URL segment. */
	label: string;
	children: ContentNode[];
};
