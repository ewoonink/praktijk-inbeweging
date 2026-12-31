<script lang="ts">
	/**
	 * The trail from the home page to the current page, as links and as a
	 * schema.org `BreadcrumbList`. The two are rendered from the same list, so
	 * the structured data always matches what the visitor sees — which is what
	 * search engines require of it.
	 */
	import JsonLd from '#lib/components/JsonLd.svelte';
	import { absoluteUrl, getSiteConfig } from '#lib/site-config.ts';

	type Crumb = { label: string; url: string };

	type Props = {
		/** From the home page down to the current page, which comes last. */
		items: Crumb[];
		/** Accessible name of the navigation landmark. */
		label?: string;
	};

	let { items, label = 'Kruimelpad' }: Props = $props();

	const site = getSiteConfig();

	const data = $derived({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.label,
			item: absoluteUrl(site, item.url)
		}))
	});
</script>

<JsonLd {data} />

<nav class="breadcrumbs" aria-label={label}>
	<ol>
		{#each items as item, index (item.url)}
			<li>
				{#if index < items.length - 1}
					<a href={item.url}>{item.label}</a>
				{:else}
					<span aria-current="page">{item.label}</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>

<style>
	ol {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: 0.9375rem;
		color: var(--text-meta);
	}

	/* The separator is decoration: the empty alternative text keeps screen
	   readers from announcing it between every two links. */
	li + li::before {
		content: '›' / '';
		padding-inline: 0.5rem;
	}

	/* Small text, but the link itself still clears 44px for a finger. */
	a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
	}
</style>
