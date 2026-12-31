<script lang="ts">
	/**
	 * The logo as a link to the home page. The image carries the name and the
	 * tagline, so its alt text is the link's accessible name.
	 *
	 * The file is the practice's own artwork with its own colours: it does not
	 * follow the palette in `theme.css`. In dark mode it is inverted, with the
	 * hue turned back, otherwise its dark lettering would vanish against the
	 * dark page.
	 *
	 * There are two files with the same artwork. `stacked` has the tagline on two
	 * lines, because on one line it would be unreadably small on a phone; `wide`
	 * has it on one line, for the large logo where there is room. The
	 * lettering is the name and tagline in `practice.ts`: change them together.
	 */
	import stacked from '#site/assets/logo-esther-stacked.svg';
	import wide from '#site/assets/logo-esther.svg';
	import { practice } from '#site/practice.ts';

	type Props = {
		/** `header` for the site's header; `large` where the logo stands on its
		 * own, as on the welcome page: about 1.8 times as large. */
		size?: 'header' | 'large';
	};

	let { size = 'header' }: Props = $props();
</script>

<a class="logo" class:large={size === 'large'} href="/">
	<picture>
		{#if size === 'large'}
			<source media="(min-width: 48rem)" srcset={wide} width="980" height="153" />
		{/if}
		<img
			src={stacked}
			alt="{practice.name}, {practice.tagline.toLowerCase()}"
			width="720"
			height="168"
		/>
	</picture>
</a>

<style>
	/* The logo gives way first when the header gets tight, so the appointment
	   button and the menu always fit next to it. */
	.logo {
		display: flex;
		flex: 0 1 auto;
		align-items: center;
		min-width: 0;
		min-height: 44px;
	}

	/* The file is cropped to the artwork, so its edges are the logo's edges:
	   the left one lines up with the content below without any correction.
	   `width` and `height` on the element reserve the space before the image
	   arrives; this keeps the proportions while the width follows the room. */
	img {
		display: block;
		width: 11rem;
		max-width: 100%;
		height: auto;
	}

	.large img {
		width: 20.5rem;
	}

	:global(.dark) img {
		filter: invert(1) hue-rotate(180deg);
	}

	@media (min-width: 48rem) {
		.large img {
			width: 33.2rem;
		}
	}

	@media (min-width: 64rem) {
		.logo:not(.large) img {
			width: 13rem;
		}
	}
</style>
