/**
 * The templates a page can name in its frontmatter (`template: home`).
 *
 * A module of its own, apart from the registry in `index.ts`: the content
 * module checks every page against these names, and the templates themselves
 * import the content module, so importing the registry there would make a
 * cycle.
 */

export const templateNames = [
	'standaard',
	'home',
	'contact',
	'over-mij',
	'afspraak',
	'welkom'
] as const;

export type TemplateName = (typeof templateNames)[number];

/** The template of a page without `template` in its frontmatter. */
export const defaultTemplate: TemplateName = 'standaard';

export function isTemplateName(name: string): name is TemplateName {
	return (templateNames as readonly string[]).includes(name);
}
