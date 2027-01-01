import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';
import { preprocessPlaceholders } from './src/lib/content/preprocess-placeholders.js';
import { remarkEscapeSvelte } from './src/lib/content/remark-escape-svelte.js';
import { remarkFollowedLinks } from './src/lib/content/remark-followed-links.js';
import { remarkLinkIcons } from './src/lib/content/remark-link-icons.js';
import { remarkTrailingBackslash } from './src/lib/content/remark-trailing-backslash.js';
import { practice } from './src/site/practice.ts';
import { ratePlaceholders } from './src/site/rates.ts';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { execSync } from 'node:child_process';

/** Esther's site for physiotherapy and manual therapy. */
const physiotherapySite = 'https://fysiotherapie-manueletherapie-inbeweging.nl/';

function getCommitId(): string {
	// `COMMIT_REF` is set by Netlify during a build.
	const env = process.env.COMMIT_REF || process.env.GITHUB_SHA || process.env.COMMIT_SHA;
	if (env) return env.slice(0, 7);
	try {
		return execSync('git rev-parse --short HEAD').toString().trim();
	} catch {
		return 'unknown';
	}
}

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			// Markdown is a first-class source format: the pages under `src/content` are
			// authored in `.md` and compiled to Svelte components at build time.
			extensions: ['.svelte', '.md'],
			preprocess: [
				// `[[tarief-behandeling]]` and the like become the amounts in
				// `src/site/rates.ts`, before mdsvex sees the file.
				preprocessPlaceholders({ values: ratePlaceholders }),
				mdsvex({
					extensions: ['.md'],
					// `remarkEscapeSvelte` keeps `{`, `}` and `<` in the text as text, so
					// whatever is written there cannot break the build.
					// `remarkFollowedLinks` lets search engines count the links to
					// Esther's own sites; `remarkLinkIcons` puts an icon in front of them.
					remarkPlugins: [
						remarkTrailingBackslash,
						remarkEscapeSvelte,
						[remarkFollowedLinks, { sites: [practice.therapist.website, physiotherapySite] }],
						[
							remarkLinkIcons,
							{
								icons: {
									[practice.therapist.website]: '#site/icons/EndlessKnot.svelte',
									[physiotherapySite]: '#site/icons/Spine.svelte'
								}
							}
						]
					]
				})
			],
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Fully static: every page is prerendered into `build/`, with no server or
			// functions behind it (Netlify, see `netlify.toml`). `strict` (the default)
			// fails the build if a route is not prerenderable. Netlify serves a root
			// `404.html` for any path it cannot find, so the fallback goes there.
			adapter: adapter({ fallback: '404.html' })

			// No `alias` here: `#lib`, `#site` and `#content` are subpath imports in
			// `package.json`, which is what SvelteKit 3 expects instead.
		})
	],
	define: {
		__COMMIT_ID__: JSON.stringify(getCommitId()),
		// Where Netlify deploys this build, so the site can keep every copy but
		// the one on its own domain out of search engines (`#lib/deploy.ts`).
		// `CONTEXT` and `URL` are set by Netlify during a build; outside it,
		// `null`.
		__DEPLOY__: JSON.stringify(
			process.env.CONTEXT ? { context: process.env.CONTEXT, url: process.env.URL ?? null } : null
		)
	}
});
