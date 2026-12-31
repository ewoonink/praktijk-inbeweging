<script module lang="ts">
	/** The shapes of a drawing on a 24 × 24 grid, as `[tag, attributes]` pairs. */
	export type IconNode = [tag: string, attributes: Record<string, string>][];
</script>

<script lang="ts">
	/**
	 * A line drawing in the same form as a Lucide icon: a 24 × 24 grid, no fill,
	 * a round stroke in the current colour. For a picture Lucide does not have,
	 * so a drawing of our own sits next to theirs without standing out, and the
	 * CSS that sizes a Lucide icon (`width`, `height`, `stroke-width` on the
	 * `svg`) sizes this one too.
	 *
	 * The shapes come in as data, like Lucide's own icon nodes, rather than as
	 * children: inside the `svg` of this one template Svelte knows they are SVG
	 * elements.
	 */
	type Props = {
		node: IconNode;
	};

	let { node }: Props = $props();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	width="24"
	height="24"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#each node as [tag, attributes], i (i)}
		<svelte:element this={tag} {...attributes} />
	{/each}
</svg>
