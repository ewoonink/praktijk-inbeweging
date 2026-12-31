/**
 * The shape of a site's own details, and the way generic components reach them.
 *
 * Components in `#lib` are shared between websites, so they cannot import a
 * site's configuration directly — that would tie them to one site. Instead the
 * root layout hands the configuration down through Svelte context once, and a
 * component such as `<Seo />` reads it from there.
 */

import { getContext, setContext } from 'svelte';

export type SiteConfig = {
	/** Canonical base URL, without a trailing slash. */
	url: string;
	/** The site's name as visitors read it: menu, footer, `og:site_name`. */
	name: string;
	/** Home page title, and the fallback for pages without one of their own. */
	title: string;
	/** Fallback meta description for pages without one of their own. */
	description: string;
	/** `<html lang>` and `inLanguage` in the structured data, e.g. `nl`. */
	lang: string;
	/** `og:locale`, e.g. `nl_NL`. */
	locale: string;
	/**
	 * Path to the social preview image in `static/`, e.g. '/og-image.png'.
	 * While this is `null` no og:image/twitter:image tags are emitted — pointing
	 * at an image that does not exist is worse than pointing at nothing.
	 */
	ogImage: string | null;
	/**
	 * Whether search engines may index this build. `false` puts `noindex` on
	 * every page; see `isIndexable()` in `#lib/deploy.ts` for how a site
	 * decides it.
	 */
	indexable: boolean;
};

const key = Symbol('site-config');

/** Call once, in the root layout. */
export function setSiteConfig(config: SiteConfig): void {
	setContext(key, config);
}

/** The configuration the root layout provided. Throws if there is none. */
export function getSiteConfig(): SiteConfig {
	const config = getContext<SiteConfig | undefined>(key);

	if (!config)
		throw new Error('No site config in context; call setSiteConfig() in the root layout');

	return config;
}

/** Turns a path into an absolute URL based on the site's `url`. */
export function absoluteUrl(config: Pick<SiteConfig, 'url'>, pathname: string): string {
	return new URL(pathname, config.url).href;
}
