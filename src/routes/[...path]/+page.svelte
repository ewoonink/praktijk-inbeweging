<script lang="ts">
	import Page from '#lib/components/Page.svelte';
	import { content } from '#site/content.ts';
	import { site } from '#site/site.ts';
	import { templateOf } from '#site/templates/index.ts';

	let { data } = $props();

	// `+page.ts` has already established that the page exists, except for the
	// home page, which may not have an `index.md` yet.
	const current = $derived(content.findPage(data.url));

	// The page picks its own design with `template:` in its frontmatter; the
	// site's templates decide everything from there.
	const Template = $derived(current && templateOf(current));
</script>

{#if current && Template}
	<Template page={current} />
{:else}
	<!-- No `index.md` yet: the home page shows only the site name, so the site
	     builds before there is any content. -->
	<Page title={site.name} titleTemplate={false} />
{/if}
