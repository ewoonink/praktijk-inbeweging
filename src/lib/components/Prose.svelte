<script lang="ts">
	/**
	 * The wrapper around running text: a page's compiled markdown body. Its
	 * class `prose` is what `#lib/styles/typography.css` styles running text
	 * by — the space between blocks, bullets and numbers in lists — so all of
	 * the site's text styling is in that one file, and this component has
	 * none of its own.
	 *
	 * Anything that positions the body on the page — the space above it, the
	 * column width — belongs to the page, not here.
	 */
	import type { Snippet } from 'svelte';

	type Props = {
		children: Snippet;
	};

	let { children }: Props = $props();
</script>

<div class="prose">
	{@render children()}
</div>
