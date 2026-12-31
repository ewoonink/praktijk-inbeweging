/**
 * Markdown written with a `\` at the end of every line uses markdown's hard line
 * break. At the end of a paragraph there is nothing left to break, so CommonMark
 * keeps that backslash as literal text and it shows up in the rendered page. This
 * remark plugin drops it there. A `\` in the middle of a paragraph is left
 * untouched — but note that the remark version inside mdsvex does not turn it
 * into a `<br>` either, so it, too, shows up as literal text.
 *
 * Plain markdown, without the trailing backslashes, passes through unchanged, so
 * the plugin is safe to run on content from any source — hand-written or a CMS.
 *
 * Plain JavaScript rather than TypeScript so it can be imported from any config
 * file: `vite.config.ts` here (SvelteKit 3), but also a `svelte.config.js`, which
 * Node loads before any TypeScript tooling is in place (SvelteKit 2, as in
 * hermanfransen-nl).
 */
export function remarkTrailingBackslash() {
	/** Strips the trailing `\` from the last piece of text inside a block. */
	function stripLastText(/** @type {any} */ node) {
		const children = node.children;
		if (!children?.length) return;

		const last = children[children.length - 1];

		if (last.type !== 'text') {
			stripLastText(last);
			return;
		}

		last.value = last.value.replace(/[ \t]*\\$/, '');
		if (last.value === '') children.pop();
	}

	function walk(/** @type {any} */ node) {
		if (node.type === 'paragraph' || node.type === 'heading' || node.type === 'tableCell') {
			stripLastText(node);
		}

		for (const child of node.children ?? []) walk(child);
	}

	return walk;
}
