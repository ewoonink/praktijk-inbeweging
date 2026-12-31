<script lang="ts">
	/**
	 * Structured data (schema.org JSON-LD) in the head of the page. Rendered at
	 * prerender time, so search engines read it from the HTML itself.
	 */
	type Props = {
		data: Record<string, unknown>;
	};

	let { data }: Props = $props();

	// `<` is escaped so a value that happens to contain a closing script tag
	// cannot end the element early. JSON parsers read `<` as the same
	// character.
	const json = $derived(JSON.stringify(data).replace(/</g, '\\u003c'));
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${json}<\/script>`}
</svelte:head>
