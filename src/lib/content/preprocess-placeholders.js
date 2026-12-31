/**
 * Fills in placeholders such as `[[tarief-behandeling]]` in markdown before
 * mdsvex compiles it, so a value that appears on several pages (a rate, a
 * price) is written down once, in code, and every page shows the same one.
 *
 * A Svelte preprocessor rather than a remark plugin: it runs on the raw file,
 * so a placeholder works in the frontmatter (a meta description) as well as
 * in the text, and remark never sees the brackets. Plain text in the
 * markdown, so a CMS can write it; curly braces would be Svelte to mdsvex.
 *
 * An unknown name throws, so a typo fails the build and names the file
 * instead of showing `[[…]]` on the live site.
 *
 * Plain JavaScript, like `remark-trailing-backslash.js`, so any config file can
 * import it. Goes before mdsvex in the `preprocess` list.
 *
 * @param {{ values: Record<string, string>, extensions?: string[] }} options
 *   `values` maps a placeholder's name (without the brackets) to its text.
 * @returns {import('svelte/compiler').PreprocessorGroup}
 */
export function preprocessPlaceholders({ values, extensions = ['.md'] }) {
	return {
		name: 'placeholders',
		markup({ content, filename }) {
			if (!filename || !extensions.some((extension) => filename.endsWith(extension))) return;
			if (!content.includes('[[')) return;

			const code = content.replace(/\[\[([a-z0-9-]+)\]\]/g, (match, name) => {
				if (!Object.hasOwn(values, name)) {
					const known = Object.keys(values)
						.map((known) => `[[${known}]]`)
						.join(', ');
					throw new Error(`${filename}: unknown placeholder ${match}; known are ${known}`);
				}
				return values[name];
			});

			return { code };
		}
	};
}
