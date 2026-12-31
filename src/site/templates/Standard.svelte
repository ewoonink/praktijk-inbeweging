<script lang="ts">
	/**
	 * The template of every page that names no other: heading, text, the pages
	 * under it as balls, and the call to action. A page deeper than the top
	 * level also gets breadcrumbs and its sibling pages, so a visitor who lands
	 * on one treatment from a search finds the others too.
	 */
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import Page from '#lib/components/Page.svelte';
	import Prose from '#lib/components/Prose.svelte';
	import { labelOf, seoTitleOf, titleOf, type ContentPage } from '#lib/content/index.ts';
	import CtaBlock from '#site/components/CtaBlock.svelte';
	import PageCards from '#site/components/PageCards.svelte';
	import { content } from '#site/content.ts';

	type Props = {
		page: ContentPage;
	};

	let { page }: Props = $props();

	const Body = $derived(page.component);
	const children = $derived(content.childrenOf(page.url));
	const ancestors = $derived(content.ancestorsOf(page.url));
	const parent = $derived(ancestors.at(-1));
	const siblings = $derived(
		parent ? content.childrenOf(parent.page.url).filter((node) => node.page.url !== page.url) : []
	);
	const crumbs = $derived([
		{ label: 'Home', url: '/' },
		...ancestors.map((node) => ({ label: node.label, url: node.page.url })),
		{ label: labelOf(page), url: page.url }
	]);
</script>

<Page title={titleOf(page)} seoTitle={seoTitleOf(page)} description={page.meta.description}>
	{#snippet before()}
		{#if parent}
			<Breadcrumbs items={crumbs} />
		{/if}
	{/snippet}

	<Prose>
		<Body />
	</Prose>

	{#if children.length > 0}
		<PageCards nodes={children} />
	{/if}

	{#if parent && siblings.length > 0}
		<section class="related" aria-labelledby="related-title">
			<h2 id="related-title">
				Meer <a href={parent.page.url}>{parent.label.toLowerCase()}</a>
			</h2>
			<PageCards nodes={siblings} compact />
		</section>
	{/if}
</Page>

<CtaBlock />

<style>
	.related {
		margin-block-start: 3.5rem;
		padding-block-start: 2rem;
		border-block-start: 1px solid var(--rule);
	}
</style>
