<script lang="ts">
	/**
	 * The home page: a band with the heading, the page's own text — the quote
	 * and the introduction — and the appointment button. Under it, every
	 * top-level section that has pages under it, with those pages as clickable
	 * balls, so the treatments and specialisations are one tap from the start.
	 *
	 * The sections come from the content, so a new treatment appears here by
	 * itself. Beside the text, on a wide screen, stands the mark from the logo
	 * — the curved line with the dot — drawn large in the palette's colours.
	 * It is the practice's own sign, and deliberately not the cluster of
	 * circles a competitor on IJburg uses there.
	 */
	import Seo from '#lib/components/Seo.svelte';
	import { seoTitleOf, titleOf, type ContentPage } from '#lib/content/index.ts';
	import BookingButton from '#site/components/BookingButton.svelte';
	import CtaBlock from '#site/components/CtaBlock.svelte';
	import PageCards from '#site/components/PageCards.svelte';
	import { content } from '#site/content.ts';

	type Props = {
		page: ContentPage;
	};

	let { page }: Props = $props();

	const Body = $derived(page.component);
	const title = $derived(titleOf(page));
	const sections = $derived(content.menu.filter((node) => node.children.length > 0));
</script>

<Seo title={seoTitleOf(page)} description={page.meta.description} />

<section class="hero">
	<div class="hero-inner">
		<div class="hero-text">
			<h1>{title}</h1>
			<div class="hero-body">
				<Body />
			</div>
			<BookingButton />
		</div>

		<!-- The line and the dot are copied from `#site/assets/logo-esther.svg`:
		     the same path, and the dot at the same place against it, both scaled
		     by 1.33 here. Inline rather than an image, so they take the colours of
		     the palette and of dark mode. Change them together with the logo. -->
		<svg class="hero-art" viewBox="-12 0 76 112" aria-hidden="true" focusable="false">
			<!-- A soft green ball behind the mark, for colour and body. -->
			<circle class="backdrop" cx="24" cy="60" r="34" />
			<!-- A ball in the second colour where the line curls at the bottom. -->
			<circle class="second" cx="40" cy="96" r="7" />
			<path class="line" d="M16 4 C30 24 6 44 20 62 C26 70 22 76 18 80" transform="scale(1.33)" />
			<!-- The dot from the logo, with a trail of smaller dots above it: the
			     ball rolling down along the line. -->
			<circle class="dot trail-2" cx="33.5" cy="21" r="2.25" />
			<circle class="dot trail-1" cx="33.5" cy="31" r="4" />
			<circle class="dot" cx="30.6" cy="43.9" r="6.65" />
		</svg>
	</div>
</section>

{#each sections as section (section.page.url)}
	{@const id = `aanbod-${section.page.segments.join('-')}`}
	<section class="offer" aria-labelledby={id}>
		<h2 {id}><a href={section.page.url}>{section.label}</a></h2>
		<PageCards nodes={section.children} compact />
	</section>
{/each}

<div class="spacer"></div>

<CtaBlock />

<style>
	.hero {
		overflow: hidden;
		background: var(--surface-tinted);
		border-block-end: 1px solid var(--rule);
	}

	.hero-inner {
		display: grid;
		align-items: center;
		gap: 2rem;
		box-sizing: content-box;
		max-width: var(--page-max, 72rem);
		margin-inline: auto;
		padding: 2.5rem var(--page-gutter, 1.25rem) 3rem;
	}

	.hero-text {
		max-width: 40rem;
	}

	/* Deviation from the site's h1 (see `typography.css`): larger, a touch
	   bolder and tighter, because in this band the heading is the first
	   thing a visitor reads. */
	h1 {
		font-size: 2rem;
		font-weight: 650;
		letter-spacing: -0.02em;
		line-height: 1.15;
	}

	/* Deviation: the page's own markdown, a quote, then the introduction.
	   Styled here rather than with `Prose`, because in this band they are the
	   message of the whole site, not running text. */
	.hero-body {
		margin-block: 1.5rem 2rem;
	}

	.hero-body :global(blockquote) {
		position: relative;
		margin: 0;
		padding-inline-start: 1.25rem;
		border-inline-start: 4px solid var(--decor);
		font-size: 1.375rem;
		font-style: italic;
		line-height: 1.4;
		text-wrap: balance;
		color: var(--brand);
	}

	.hero-body :global(* + *) {
		margin-block-start: 1.25rem;
	}

	/* The mark from the logo. Only on a wide screen: on a phone the text and
	   the button come first. */
	.hero-art {
		display: none;
	}

	.line {
		fill: none;
		stroke: var(--text-heading);
		/* About 3.5px at this size: as light as the line in the logo looks. */
		stroke-width: 1;
		stroke-linecap: round;
	}

	.dot {
		fill: var(--brand);
	}

	.trail-1 {
		opacity: 0.5;
	}

	.trail-2 {
		opacity: 0.25;
	}

	.backdrop {
		fill: var(--surface-brand);
	}

	.second {
		fill: var(--decor);
	}

	/* Light movement, as the name of the practice says: the big ball breathes
	   slowly, the dot and its trail sway a little along the line, one after
	   the other, and the ball at the curl drifts. Only for visitors who have
	   not asked their system for less motion; the others see it standing
	   still. The distances are in the SVG's own units, so the dot stays
	   against the line. */
	@media (prefers-reduced-motion: no-preference) {
		.backdrop {
			transform-box: fill-box;
			transform-origin: center;
			animation: breathe 7s ease-in-out infinite alternate;
		}

		.dot {
			animation: sway 4s ease-in-out infinite alternate;
		}

		.trail-1 {
			animation-delay: 0.3s;
		}

		.trail-2 {
			animation-delay: 0.6s;
		}

		.second {
			animation: drift 9s ease-in-out infinite alternate;
		}
	}

	@keyframes breathe {
		to {
			scale: 1.04;
		}
	}

	@keyframes sway {
		to {
			translate: -0.6px 3px;
		}
	}

	@keyframes drift {
		to {
			translate: -2px -1.5px;
		}
	}

	.offer {
		box-sizing: content-box;
		max-width: var(--page-max, 72rem);
		margin-inline: auto;
		padding: 3rem var(--page-gutter, 1.25rem) 0;
	}

	/* Deviation from the site's h2: a section of the home page is a band of
	   its own, so its heading is a step larger than one in running text. */
	h2 {
		font-size: 1.5rem;
	}

	.offer :global(.cards) {
		margin-block-start: 1.5rem;
	}

	.spacer {
		height: 4rem;
	}

	@media (min-width: 48rem) {
		.hero-inner {
			grid-template-columns: 3fr 2fr;
			gap: 3rem;
			padding-block: 4.5rem 5rem;
		}

		h1 {
			font-size: 2.75rem;
		}

		.hero-body :global(blockquote) {
			font-size: 1.625rem;
		}

		/* Deviation from the site's paragraph: in this band the introduction
		   is the message of the whole site. A quote keeps its own size. */
		.hero-body :global(p:not(blockquote p)) {
			font-size: 1.125rem;
		}

		.hero-art {
			display: block;
			justify-self: center;
			width: auto;
			height: 26rem;
		}
	}
</style>
