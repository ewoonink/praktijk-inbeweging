/**
 * The markdown pages of this site: every `.md` under `src/content`, in any
 * folder depth. The file path is the URL — see `#lib/content/index.ts`.
 *
 * The glob lives here rather than in `#lib` because Vite only accepts a literal
 * pattern, and the pattern names this site's content folder.
 */

import { createContent, type MarkdownModule } from '#lib/content/index.ts';
import { isTemplateName, templateNames } from '#site/templates/names.ts';

const modules = import.meta.glob<MarkdownModule>('/src/content/**/*.md', { eager: true });

// `trailingSlash` matches the `trailingSlash = 'always'` in `src/routes/+layout.ts`,
// so every link points at the URL the page is actually served at.
export const content = createContent(modules, '/src/content/', { trailingSlash: true });

// `template` names something that exists in code, not in the content. Checked
// here, a typo fails the build and names the file.
for (const page of content.pages) {
	const { template } = page.meta;

	if (template !== undefined && !isTemplateName(template)) {
		throw new Error(
			`${page.file}: unknown template "${template}"; known are ${templateNames.join(', ')}`
		);
	}
}
