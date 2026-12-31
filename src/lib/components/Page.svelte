<script lang="ts">
	/**
	 * The frame every page sits in: the head tags, a heading and a reading column.
	 * It decides the shape of a page, never its content — the body is whatever
	 * the route renders inside it.
	 */
	import type { Snippet } from 'svelte';
	import Seo from '#lib/components/Seo.svelte';

	type Props = {
		/** Shown as the page heading and used as the document title. Leave out to
		 * show no heading and fall back to the site title. */
		title?: string;
		/** Document title when it should differ from the heading; falls back to
		 * `title`. */
		seoTitle?: string;
		description?: string;
		/** Set to false when the title already carries the site name, e.g. the home page. */
		titleTemplate?: boolean;
		/** Keeps the page out of search indexes, e.g. an error page. */
		noindex?: boolean;
		/** Rendered above the heading, e.g. breadcrumbs. */
		before?: Snippet;
		children?: Snippet;
	};

	let { title, seoTitle, description, titleTemplate, noindex, before, children }: Props = $props();
</script>

<Seo title={seoTitle ?? title} {description} {titleTemplate} {noindex} />

<article class="page">
	{#if before}
		{@render before()}
	{/if}
	{#if title}
		<h1>{title}</h1>
	{/if}
	{#if children}
		{@render children()}
	{/if}
</article>

<style>
	/* Mobile first: the gutter and the measure are the only things that grow.
	   The page is as wide as the header (`--page-max`, gutters outside it
	   thanks to `content-box`), so its content starts at the same left edge
	   as the logo. Everything in it keeps to the measure of a text column
	   (`--page-column`) from that edge. */
	.page {
		box-sizing: content-box;
		max-width: var(--page-max, 72rem);
		margin-inline: auto;
		padding: 1.5rem var(--page-gutter, 1.25rem) 4rem;
	}

	.page > :global(*) {
		max-width: var(--page-column, 46rem);
	}

	@media (min-width: 60rem) {
		.page {
			padding-block: 2.5rem 6rem;
		}
	}
</style>
