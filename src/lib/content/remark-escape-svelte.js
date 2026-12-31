/**
 * Keeps the text of a markdown page text. mdsvex compiles markdown into a
 * Svelte component, so `{`, `}` and `<` in the text are Svelte to it: `{x}` is
 * an expression, `a<b` the start of an element. Either fails the build or
 * renders something other than what was written. A CMS cannot be expected to
 * avoid them, and it does not escape braces at all, so this plugin makes them
 * harmless at build time.
 *
 * mdsvex writes the value of a text node into the component as it is, as
 * HTML. So the plugin writes those three characters as entities, which Svelte
 * shows as the characters themselves, and leaves everything else — `&`
 * included — as mdsvex has it: mdsvex itself already turns an escaped `\<`
 * into `&lt;`. HTML in the markdown gets the same treatment, so it shows as
 * the text it is instead of as markup: content holds no markup, and a CMS
 * does not filter HTML when it saves.
 *
 * One quirk of the markdown parser inside mdsvex: in a table cell it does not
 * process a backslash escape, so the `\` that Sveltia writes before a `<`
 * that looks like a tag (`\<x>`) would show up on the page. A single
 * backslash right before HTML is dropped for that reason.
 *
 * Code spans and code blocks are left alone, because mdsvex escapes those
 * itself. Links, autolinks included, are only touched in their text. Not
 * covered: a brace in a link's URL or title, or in an image's alt text, which
 * end up in an attribute. The CMS offers no images, and URLs carry no braces.
 *
 * Plain JavaScript, like `remark-trailing-backslash.js`, so any config file
 * can import it. Goes after `remarkTrailingBackslash`.
 */

function escapeSvelte(/** @type {string} */ text) {
	return text.replace(/</g, '&lt;').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');
}

export function remarkEscapeSvelte() {
	function walk(/** @type {any} */ node) {
		const children = node.children ?? [];

		children.forEach((/** @type {any} */ child, /** @type {number} */ index) => {
			if (child.type === 'text') {
				child.value = escapeSvelte(child.value);
			} else if (child.type === 'html') {
				child.value = escapeSvelte(child.value);

				// One backslash, not an escaped one (`\\`), right before the HTML.
				const previous = children[index - 1];
				if (previous?.type === 'text' && /(^|[^\\])\\$/.test(previous.value)) {
					previous.value = previous.value.slice(0, -1);
				}
			} else {
				walk(child);
			}
		});
	}

	return walk;
}
