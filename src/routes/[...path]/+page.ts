import { error } from '@sveltejs/kit';
import { content } from '#site/content.ts';
import type { EntryGenerator, PageLoad } from './$types';

/**
 * One prerendered page per markdown file under `src/content`, plus the home
 * page, which always exists — with or without an `index.md` — so the site
 * builds before there is any content.
 */
export const entries: EntryGenerator = () => [
	{ path: '' },
	...content.pages.map((page) => ({ path: page.segments.join('/') })).filter(({ path }) => path)
];

/**
 * The page itself is a compiled Svelte component, which cannot travel through
 * `load` — the page looks it up by URL. This guards the URL, so an unknown one
 * is a 404 instead of a blank page.
 */
export const load: PageLoad = ({ params }) => {
	const url = `/${params.path}`;

	if (url !== '/' && !content.findPage(url)) {
		error(404, 'Pagina niet gevonden');
	}

	return { url };
};
