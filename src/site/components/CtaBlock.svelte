<script lang="ts">
	/**
	 * The band at the end of a page that asks for the next step: plan an
	 * appointment, or call or mail first. Visitors from search land on any page,
	 * not just the home page, so every page ends with it.
	 */
	import BookingButton from '#site/components/BookingButton.svelte';
	import { phoneInternational, practice } from '#site/practice.ts';
</script>

<section class="cta" aria-labelledby="cta-title">
	<div class="inner">
		<div class="text">
			<h2 id="cta-title">Afspraak maken</h2>
			<!-- `prose`: this is running text, so its links are underlined like
			     links in a page's text, not only coloured. -->
			<p class="prose">
				Plan je afspraak online, op een moment dat jou uitkomt. Heb je vooraf nog vragen, of twijfel
				je of dit iets voor je is? Dan bespreken we dat graag even: bel
				<a href="tel:{phoneInternational}">{practice.phone}</a>
				of mail naar <a href="mailto:{practice.email}">{practice.email}</a>.
			</p>
		</div>
		<BookingButton />
	</div>
</section>

<style>
	.cta {
		background: var(--surface-tinted);
		border-block-start: 1px solid var(--rule);
	}

	.inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.25rem;
		box-sizing: content-box;
		max-width: var(--page-max, 72rem);
		margin-inline: auto;
		padding: 2.5rem var(--page-gutter, 1.25rem);
	}

	/* The band is as wide as the header, so the text starts under the logo
	   and the button ends under the header's button; the text itself keeps
	   to the measure of a column. */
	.text {
		max-width: var(--page-column, 46rem);
	}

	/* Deviations from the site's h2 and paragraph: the band closes every
	   page, so its heading is a step larger than one in running text, and its
	   short text has the line height of the cards on the contact page (1.6)
	   rather than that of running text. */
	h2 {
		font-size: 1.5rem;
	}

	p {
		margin-block-start: 0.5rem;
		line-height: 1.6;
	}

	/* Phone numbers and addresses do not break in the middle. */
	a {
		white-space: nowrap;
	}

	@media (min-width: 48rem) {
		.inner {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 2rem;
			padding-block: 3rem;
		}
	}
</style>
