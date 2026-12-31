<script lang="ts">
	/**
	 * Per-page head tags: title, description, canonical, robots, Open Graph and
	 * Twitter. The site's own details come from `getSiteConfig()`, so this
	 * component works unchanged on any site that provides them.
	 */
	import { page } from '$app/state';
	import { absoluteUrl, getSiteConfig } from '#lib/site-config.ts';

	type Props = {
		/** Page title. Followed by the site name unless `titleTemplate` is off. */
		title?: string;
		/** Falls back to the site description. */
		description?: string;
		/** Canonical path; defaults to the current page's path. */
		canonical?: string;
		/** Set to false when the title already carries the site name. */
		titleTemplate?: boolean;
		/** Keeps the page out of search indexes. A build that may not be indexed
		 * at all (`site.indexable`) does this for every page by itself. */
		noindex?: boolean;
		type?: 'website' | 'article';
	};

	const site = getSiteConfig();

	let {
		title,
		description,
		canonical,
		titleTemplate = true,
		noindex = false,
		type = 'website'
	}: Props = $props();

	const fullTitle = $derived(
		!title ? site.title : titleTemplate ? `${title} — ${site.name}` : title
	);
	const fullDescription = $derived(description ?? site.description);
	const canonicalUrl = $derived(absoluteUrl(site, canonical ?? page.url.pathname));
	const imageUrl = $derived(site.ogImage ? absoluteUrl(site, site.ogImage) : null);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={fullDescription} />
	<link rel="canonical" href={canonicalUrl} />
	{#if noindex || !site.indexable}
		<meta name="robots" content="noindex, nofollow" />
	{:else}
		<meta name="robots" content="index, follow, max-image-preview:large" />
	{/if}

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content={site.locale} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={fullDescription} />
	<meta property="og:url" content={canonicalUrl} />
	{#if imageUrl}
		<meta property="og:image" content={imageUrl} />
	{/if}

	<meta name="twitter:card" content={imageUrl ? 'summary_large_image' : 'summary'} />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={fullDescription} />
	{#if imageUrl}
		<meta name="twitter:image" content={imageUrl} />
	{/if}
</svelte:head>
