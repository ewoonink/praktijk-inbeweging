<script lang="ts">
	/**
	 * The page about Esther: her portrait at the top right, the page's own text
	 * beside and under it, and the call to action. A visitor deciding whether
	 * to book wants to see who will treat them; the photo puts a face to the
	 * name before the first line of text.
	 *
	 * Meant for a top-level page without pages under it, so unlike
	 * `standaard` it has no breadcrumbs, no section list and no sibling pages.
	 */
	import Page from '#lib/components/Page.svelte';
	import Prose from '#lib/components/Prose.svelte';
	import { seoTitleOf, titleOf, type ContentPage } from '#lib/content/index.ts';
	import CtaBlock from '#site/components/CtaBlock.svelte';
	import Portrait from '#site/components/Portrait.svelte';

	type Props = {
		page: ContentPage;
	};

	let { page }: Props = $props();

	const Body = $derived(page.component);
</script>

<Page title={titleOf(page)} seoTitle={seoTitleOf(page)} description={page.meta.description}>
	<!-- In `before`, ahead of the heading, so the photo floats level with it
	     and the heading and the text run along its left side. On a wide screen
	     the page is wider than its text column, and the photo sits in the room
	     to the right of the column. -->
	{#snippet before()}
		<Portrait />
	{/snippet}

	<Prose>
		<Body />
	</Prose>
</Page>

<CtaBlock />
