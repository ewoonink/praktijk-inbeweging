<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { ModeWatcher } from 'mode-watcher';
	import JsonLd from '#lib/components/JsonLd.svelte';
	import { Toaster } from '#lib/components/ui/sonner/index.ts';
	import { setSiteConfig } from '#lib/site-config.ts';
	import PaletteSwitcher from '#site/components/PaletteSwitcher.svelte';
	import SiteFooter from '#site/components/SiteFooter.svelte';
	import SiteHeader from '#site/components/SiteHeader.svelte';
	import { content } from '#site/content.ts';
	import { darkModeDisabled, site } from '#site/site.ts';
	import { structuredData } from '#site/structured-data.ts';
	import { defaultTemplate } from '#site/templates/names.ts';

	let { children } = $props();

	// Generic components in `#lib` (such as <Seo />) read the site's details from
	// context, so they never import anything from `#site`.
	setSiteConfig(site);

	// The welcome page carries the logo and the address itself.
	const current = $derived(content.findPage(page.url.pathname));
	const standsAlone = $derived(
		current !== undefined && (current.meta.template ?? defaultTemplate) === 'welkom'
	);
</script>

<!-- Site-wide structured data: the website and the practice. Title,
     description and canonical come from <Seo /> per page. -->
<JsonLd data={structuredData} />

<!-- Left out altogether instead of set to light: it remembers the mode in the
     browser, so for anyone who visited before it would keep following the
     device. Without it nothing puts `.dark` on <html>. -->
{#if !darkModeDisabled}
	<ModeWatcher />
{/if}

{#if standsAlone}
	<!-- The page fills the screen on its own, without header or footer. -->
	<main>
		{@render children()}
	</main>
{:else}
	<!-- The first thing a keyboard reaches: past the header and the menu,
	     straight to the page itself. Hidden until it has focus. -->
	<a class="skip-link" href="#inhoud">Naar de inhoud</a>

	<!-- Header, page and footer share one column, so the footer sits against the
	     bottom of the screen while the page is shorter than it. -->
	<div class="shell">
		<SiteHeader />

		<main id="inhoud" tabindex="-1">
			{@render children()}
		</main>

		<SiteFooter />
	</div>
{/if}

<PaletteSwitcher />

<!-- The toaster looks at the device by itself, also without <ModeWatcher />. -->
<Toaster {...darkModeDisabled ? { theme: 'light' } : {}} />

<style>
	.shell {
		display: flex;
		flex-direction: column;
		min-height: 100svh;
	}

	/* Focused only as the target of the skip link; no ring around the page. */
	main:focus {
		outline: none;
	}

	.skip-link {
		position: absolute;
		top: 0.5rem;
		left: 0.5rem;
		z-index: 60;
		padding: 0.75rem 1rem;
		border-radius: 0.5rem;
		background: var(--brand);
		color: var(--on-brand);
		font-weight: 600;
		translate: 0 -200%;
	}

	.skip-link:focus {
		translate: 0 0;
	}
</style>
