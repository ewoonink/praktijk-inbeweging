import { absoluteUrl } from '#lib/site-config.ts';
import { site } from '#site/site.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

/**
 * Generated rather than kept in `static/`, so the sitemap URL follows the
 * domain in `#site/site.ts` instead of being written down a second time.
 *
 * Crawling stays allowed even on a build that may not be indexed: a search
 * engine has to be able to fetch a page to read its `noindex`. A `Disallow`
 * would hide that tag, and a blocked URL can still end up in the index.
 */
export const GET: RequestHandler = async () => {
	const body = `# allow crawling everything by default
User-agent: *
Disallow:

Sitemap: ${absoluteUrl(site, '/sitemap.xml')}
`;

	return new Response(body, {
		headers: { 'Content-Type': 'text/plain' }
	});
};
