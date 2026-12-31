<script lang="ts">
	/**
	 * The logo and the appointment button. The site is one page, so there is no
	 * menu; the button stays in the header at every width, because it is what
	 * the site is for.
	 */
	import BookingButton from '#site/components/BookingButton.svelte';
	import Logo from '#site/components/Logo.svelte';
</script>

<header class="site-header">
	<div class="bar">
		<Logo />

		<span class="booking-short">
			<BookingButton label="Afspraak" size="compact" icon={false} />
		</span>
		<span class="booking-long">
			<BookingButton label="Afspraak maken" size="compact" />
		</span>
	</div>
</header>

<style>
	/* The header stays at the top of the screen while the page scrolls, on
	   every width: the appointment button is always one tap away. Sticky rather than fixed, so it keeps its place in the column and
	   the page needs no padding to start below it. Its background is opaque,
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
		justify-content: space-between;
		gap: 0.75rem;
		box-sizing: content-box;
		max-width: var(--page-max, 72rem);
		margin-inline: auto;
		padding: 0.625rem var(--page-gutter, 1.25rem);
	}

	/* A short label on a phone, the long one as soon as the room allows. */
	.booking-long {
		display: none;
	}

	@media (min-width: 30rem) {
		.booking-short {
			display: none;
		}

		.booking-long {
			display: inline;
		}
	}

	@media (min-width: 64rem) {
		.bar {
			padding-block: 0.875rem;
		}
	}
</style>
