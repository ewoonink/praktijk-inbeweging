<script lang="ts">
	/**
	 * The logo, as the link to the home page. The site is one page without a menu
	 * and does not use the online agenda, so there is nothing else in it. The
	 * welcome page carries its own logo; this header is for the error page and
	 * any page that is added later.
	 */
	import Logo from '#site/components/Logo.svelte';
</script>

<header class="site-header">
	<div class="bar">
		<Logo />
	</div>
</header>

<style>
	/* The header stays at the top of the screen while the page scrolls, on
	   every width. Sticky rather than fixed, so it keeps its place in the
	   column and the page needs no padding to start below it. Its background is opaque,
	   so text scrolls out of sight underneath. Above the page, below the
	   palette switcher (40) and the skip link (60). */
	.site-header {
		position: sticky;
		top: 0;
		z-index: 30;
		border-block-end: 1px solid var(--rule);
		background: var(--surface-page);
	}

	/* A jump to an anchor (`#adres`, the skip link) lands below the header
	   instead of under it. A bit more than the header's height at any width. */
	:global(html) {
		scroll-padding-top: 5.5rem;
	}

	.bar {
		display: flex;
		align-items: center;
		box-sizing: content-box;
		max-width: var(--page-max, 72rem);
		margin-inline: auto;
		padding: 0.625rem var(--page-gutter, 1.25rem);
	}

	@media (min-width: 64rem) {
		.bar {
			padding-block: 0.875rem;
		}
	}
</style>
