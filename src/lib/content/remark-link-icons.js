/**
 * Puts an icon in front of a link that stands on its own in a list item, so a
 * list of links to other sites shows at a glance what each one is about. The
 * markdown stays plain: which site gets which icon is set in the config.
 *
 * `icons` maps the address of a site to the module of a Svelte component, e.g.
 * `{ 'https://www.example.com/': '#site/icons/Example.svelte' }`. Sites are
 * compared by host name, as in `remark-followed-links.js`. A link within a
 * sentence gets no icon: there it would only interrupt the reading.
 *
 * mdsvex compiles the page into a Svelte component, so the plugin writes the
 * icon as a component and adds the script that imports it. The drawing is then
 * in the prerendered HTML and takes the colour of the text around it. The
 * icon goes inside the link, so it is part of what can be clicked; the link's
 * name does not change as long as the icon is hidden from screen readers.
 *
 * Plain JavaScript, like `remark-trailing-backslash.js`, so any config file can
 * import it. Goes after `remarkEscapeSvelte`, which would otherwise turn the
 * component and the script into text.
 */

import { hostOf } from './remark-followed-links.js';

export function remarkLinkIcons(/** @type {{ icons: Record<string, string> }} */ { icons }) {
	const sites = Object.entries(icons).map(([site, module], index) => ({
		host: hostOf(site),
		module,
		component: `LinkIcon${index}`
	}));

	return (/** @type {any} */ tree) => {
		/** @type {Set<(typeof sites)[number]>} */
		const used = new Set();

		function walk(/** @type {any} */ node) {
			if (node.type === 'listItem') {
				// The text of a list item is a paragraph, also where the HTML shows none.
				const content = node.children[0]?.children ?? [];
				const link = content.length === 1 && content[0].type === 'link' ? content[0] : undefined;
				const site = link && sites.find(({ host }) => host === hostOf(link.url));

				if (site) {
					link.children.unshift({ type: 'html', value: `<${site.component} />` });
					used.add(site);
				}
			}

			for (const child of node.children ?? []) walk(child);
		}

		walk(tree);

		if (used.size > 0) {
			const imports = [...used].map(
				({ component, module }) => `import ${component} from '${module}';`
			);
			tree.children.push({ type: 'html', value: `<script>\n${imports.join('\n')}\n</script>` });
		}
	};
}
