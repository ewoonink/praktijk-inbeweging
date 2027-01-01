/**
 * Takes `rel="nofollow"` off the links to the sites a site vouches for. mdsvex
 * puts it on every external link in a markdown page, which tells a search
 * engine not to count the link. That is a safe default for a link to anyone,
 * but not for a link to another site of the same owner.
 *
 * `sites` are the addresses of those sites, e.g. `['https://www.example.com/']`.
 * A link counts as one of them by its host name, with or without `www.`, so
 * any page of the site and either spelling is covered. Every other external
 * link keeps what mdsvex gave it.
 *
 * Plain JavaScript, like `remark-trailing-backslash.js`, so any config file can
 * import it. mdsvex adds the `rel` before it runs the plugins of the site, so
 * the place among them does not matter.
 */

/** The host name without `www.`; empty for a link within the site. */
export function hostOf(/** @type {string} */ url) {
	return URL.canParse(url) ? new URL(url).hostname.replace(/^www\./, '') : '';
}

export function remarkFollowedLinks(/** @type {{ sites: string[] }} */ { sites }) {
	const hosts = new Set(sites.map(hostOf));

	function walk(/** @type {any} */ node) {
		if (node.type === 'link' && hosts.has(hostOf(node.url))) {
			delete node.data?.hProperties?.rel;
		}

		for (const child of node.children ?? []) walk(child);
	}

	return walk;
}
