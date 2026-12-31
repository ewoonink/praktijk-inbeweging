/**
 * The templates of this site: the design of a page, chosen per page with
 * `template:` in its frontmatter. The content only holds text and data; how a
 * page looks is decided here. A template gets the page and finds whatever
 * else it needs — the pages under it, the menu — in `#site/content.ts`.
 */

import type { Component } from 'svelte';
import type { ContentPage } from '#lib/content/index.ts';
import About from './About.svelte';
import Booking from './Booking.svelte';
import Contact from './Contact.svelte';
import Home from './Home.svelte';
import Standard from './Standard.svelte';
import Welcome from './Welcome.svelte';
import { defaultTemplate, type TemplateName } from './names.ts';

export type TemplateProps = {
	page: ContentPage;
};

const templates: Record<TemplateName, Component<TemplateProps>> = {
	standaard: Standard,
	home: Home,
	contact: Contact,
	'over-mij': About,
	afspraak: Booking,
	welkom: Welcome
};

/**
 * The template a page asks for. `#site/content.ts` has already checked the
 * name, so this always finds one.
 */
export function templateOf(page: ContentPage): Component<TemplateProps> {
	return templates[(page.meta.template ?? defaultTemplate) as TemplateName];
}
