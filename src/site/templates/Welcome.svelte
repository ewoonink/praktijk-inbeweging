<script lang="ts">
	/**
	 * The home page of a site that is one page: the logo, Esther's portrait, the
	 * text of `src/content/index.md` with the links to her two websites, and the
	 * address. It stands on its own: the root layout leaves out the header and
	 * footer on a page with this template.
	 *
	 * The logo is the heading: its alt text is what a screen reader reads as the
	 * `h1`. The page's `title` is only its title in the browser tab and in Google.
	 */
	import Seo from '#lib/components/Seo.svelte';
	import { seoTitleOf, type ContentPage } from '#lib/content/index.ts';
	import Logo from '#site/components/Logo.svelte';
	import Portrait from '#site/components/Portrait.svelte';
	import { practice } from '#site/practice.ts';

	type Props = {
		page: ContentPage;
	};

	let { page }: Props = $props();

	const Body = $derived(page.component);
</script>

<Seo title={seoTitleOf(page)} titleTemplate={false} description={page.meta.description} />

<div class="welcome">
	<div class="inner">
		<h1><Logo size="large" /></h1>

		<!-- A block of its own, not a flex item per element, so the portrait
		     can float and the text run along its left side. -->
		<div class="intro">
			<Portrait />

			<Body />

			<address>
				{practice.name} · {practice.address.building} ·
				{practice.address.street} · {practice.address.postalCode}
				{practice.address.city}
			</address>
		</div>
	</div>
</div>

<style>
	/* The band fills the screen, so the page stands on its own without the
	   header and footer of the site. */
	.welcome {
		display: flex;
		align-items: center;
		min-height: 100svh;
		background: var(--surface-tinted);
	}

	.inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.25rem;
		box-sizing: content-box;
		width: 100%;
		max-width: var(--page-column, 46rem);
		margin-inline: auto;
		padding: 3rem var(--page-gutter, 1.25rem);
	}

	/* Stretched to the full column, so the portrait floats against its right
	   edge, and a formatting context of its own, so the portrait stays inside
	   it. The space above sits here rather than on the text, so the tops of
	   the text and the portrait line up. */
	.intro {
		display: flow-root;
		align-self: stretch;
		margin-block-start: 1.5rem;
	}

	/* Inside `.intro` the column's `gap` does not reach them, so the
	   paragraphs keep the same distance themselves. The line height deviates
	   from the site's (1.7 against 1.5): a few short paragraphs, set loose. */
	.intro :global(p) {
		margin-block-start: 1.25rem;
		line-height: 1.7;
	}

	.intro :global(p:first-of-type) {
		margin-block-start: 0;
	}

	/* The links to Esther's sites: each on a line of its own and
	   44px high, so they stand out and are easy to hit with a thumb. */
	.intro :global(ul) {
		margin: 1rem 0 0;
		padding: 0;
		list-style: none;
	}

	.intro :global(li a) {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		min-height: 44px;
		font-weight: 600;
		/* Beside its icon the longest one does not fit on the narrowest phones. */
		white-space: normal;
	}

	.intro :global(li + li) {
		margin-block-start: 0.5rem;
	}

	/* The icon in front of each link, which `remarkLinkIcons` puts there, in a
	   round green field. The field is the icon's
	   own padding: 28px of drawing in a ball of 44px, as high as the link.
	   Smaller, the weave of the endless knot closes up. */
	.intro :global(li svg) {
		box-sizing: content-box;
		flex: none;
		width: 28px;
		height: 28px;
		padding: 8px;
		border-radius: 50%;
		background: var(--surface-brand);
		color: var(--brand);
		stroke-width: 1.75;
	}

	/* Underlined, not only coloured: someone who does not see the colour
	   difference still sees the link (WCAG 1.4.1). Phone numbers and addresses
	   do not break in the middle. */
	.intro :global(a) {
		text-decoration-line: underline;
		white-space: nowrap;
	}

	/* Under the portrait, at the distance the portrait keeps itself, or under
	   the text where that is longer, as on a phone. */
	address {
		clear: right;
		margin-block-start: 1.75rem;
		font-size: 0.9375rem;
		font-style: normal;
		color: var(--text-subtle);
	}
</style>
