/**
 * The markdown pages of this site: every `.md` under `src/content`, in any
 * folder depth. The file path is the URL — see `#lib/content/index.ts`.
 *
 * The glob lives here rather than in `#lib` because Vite only accepts a literal
 * pattern, and the pattern names this site's content folder.
 */

import { createContent, type MarkdownModule } from '#lib/content/index.ts';
import { icons } from '#site/icons.ts';
import { isTemplateName, templateNames } from '#site/templates/names.ts';

const modules = import.meta.glob<MarkdownModule>('/src/content/**/*.md', { eager: true });

// `trailingSlash` matches the `trailingSlash = 'always'` in `src/routes/+layout.ts`,
// so every link points at the URL the page is actually served at.
export const content = createContent(modules, '/src/content/', { trailingSlash: true });

// `template` and `icon` name things that exist in code, not in the content. A
// typo would otherwise render the wrong template or an empty ball without any
// warning; checked here, it fails the build and names the file.
for (const page of content.pages) {
	const { template, icon } = page.meta;

	if (template !== undefined && !isTemplateName(template)) {
		throw new Error(
			`${page.file}: unknown template "${template}"; known are ${templateNames.join(', ')}`
		);
	}

	if (icon !== undefined && !(icon in icons)) {
		throw new Error(
			`${page.file}: unknown icon "${icon}"; known are ${Object.keys(icons).join(', ')}`
		);
	}
}
