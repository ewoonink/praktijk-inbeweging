import { absoluteUrl } from '#lib/site-config.ts';
import { content } from '#site/content.ts';
import { site } from '#site/site.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

/**
 * Every markdown page under `src/content`, so a new page lands in the sitemap
 * without touching this file. The home page is listed always, because the
 * route serves it even before there is an `index.md`.
 */
export const GET: RequestHandler = async () => {
	const paths = new Set(['/', ...content.pages.map((page) => page.url)]);

	const urls = [...paths]
		.map((path) => `\t<url>\n\t\t<loc>${absoluteUrl(site, path)}</loc>\n\t</url>`)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml' }
	});
};
