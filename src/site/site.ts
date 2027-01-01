/**
 * This site's own details. One place for everything that shows up in the meta
 * tags, the sitemap, robots.txt and the structured data. The root layout hands
 * it to the generic components in `#lib` through `setSiteConfig()`.
 *
 * The practice itself — address, phone, registrations — is in
 * `practice.ts`. `<html lang>` is set separately, in `src/app.html`.
 */

import { isIndexable } from '#lib/deploy.ts';
import type { SiteConfig } from '#lib/site-config.ts';

const url = 'https://praktijk-inbeweging.nl';

/**
 * While `true`, the site has no dark mode: every visitor gets the normal, light
 * colours, also when their device is set to dark. Set it to `false` and the site
 * follows the device again, with the `.dark` colours in `theme.css`.
 */
export const darkModeDisabled: boolean = true;

export const site: SiteConfig = {
	url,
	name: 'Praktijk in Beweging',
	title: 'Praktijk in Beweging — haptotherapie en fysiotherapie in Amsterdam',
	description:
		'Praktijk in Beweging van Esther Woonink op IJburg in Amsterdam: haptotherapie, fysiotherapie en manuele therapie. Heb je een vraag? Bel of mail Esther.',
	lang: 'nl',
	locale: 'nl_NL',
	ogImage: null,
	// Only on this domain: the test address on netlify.app, deploy previews and
	// branch deploys get `noindex`.
	indexable: isIndexable(url, __DEPLOY__)
};
