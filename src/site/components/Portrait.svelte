<script lang="ts">
	/**
	 * Esther's portrait, floated to the top right of the text that follows it,
	 * so the heading and the first lines run along its left side. Shown on the
	 * page about her and on the welcome page: one component, so the file,
	 * its dimensions and its alt text are written down once.
	 *
	 * The photo is imported from `#site/assets` like the logo, rather than
	 * placed in the markdown: the content has no image fields yet, and markdown
	 * cannot carry an image's dimensions. Imported, the file is fingerprinted
	 * and cached for good, and `width` and `height` reserve its room, so the
	 * text does not jump down when the photo arrives. Once the content gets
	 * image fields, the photo becomes one.
	 *
	 * Wherever it stands it is near the top of the page and likely the largest
	 * thing in view, so it is fetched first rather than lazily. Place it before
	 * the heading, in a block that is not a flex or grid container, or the
	 * float has nothing to float in.
	 */
	import portrait from '#site/assets/Esther-profiel.avif';
	import { practice } from '#site/practice.ts';
</script>

<img
	class="portrait"
	src={portrait}
	alt="Portretfoto van {practice.therapist.name}"
	width="213"
	height="287"
	fetchpriority="high"
/>

<style>
	/* Mobile first: on a phone the photo takes a good third of the width, so
	   the heading and the first lines still fit beside it. It never grows
	   past its own 213 pixels, which would blur it; a larger photo can raise
	   that cap together with `width` and `height` above. */
	.portrait {
		float: right;
		width: min(38%, 213px);
		height: auto;
		margin: 0 0 1rem 1rem;
		border-radius: 1.25rem;
	}

	@media (min-width: 48rem) {
		.portrait {
			margin: 0 0 1.5rem 2rem;
		}
	}
</style>
