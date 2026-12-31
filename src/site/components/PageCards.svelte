<script lang="ts">
	/**
	 * Pages as clickable balls: an icon in a round green field with the page's
	 * label, and, unless `compact`, its description beside it. A section page
	 * lists what is in it this way, and the home page shows the treatments and
	 * specialisations with it. The icon comes from the page's own frontmatter,
	 * so a new page shows up here with its icon without any code changing.
	 */
	import type { ContentNode } from '#lib/content/index.ts';
	import { iconOf } from '#site/icons.ts';

	type Props = {
		nodes: ContentNode[];
		/** Ball and label only, side by side in a grid: for the home page and "see also". */
		compact?: boolean;
	};

	let { nodes, compact = false }: Props = $props();
</script>

<ul class="cards" class:compact>
	{#each nodes as node (node.page.url)}
		{@const Icon = iconOf(node.page.meta.icon)}
		<li>
			<a class="card" href={node.page.url}>
				<span class="ball" aria-hidden="true">
					{#if Icon}
						<Icon />
					{:else}
						{node.label.charAt(0)}
					{/if}
				</span>
				<span class="text">
					<span class="label">{node.label}</span>
					{#if !compact && node.page.meta.description}
						<span class="description">{node.page.meta.description}</span>
					{/if}
				</span>
			</a>
		</li>
	{/each}
</ul>

<style>
	.cards {
		display: grid;
		gap: 0.75rem;
		margin: 2rem 0 0;
		padding: 0;
		list-style: none;
	}

	/* Mobile first: a full card is a row, ball on the left, text beside it.
	   The whole row is the link, so the target is far bigger than 44px. */
	.card {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		height: 100%;
		padding: 1rem;
		border: 1px solid var(--rule);
		border-radius: 1.25rem;
		background: var(--surface-page);
		color: var(--text-body);
		text-decoration: none;
		transition:
			border-color 0.15s ease,
			box-shadow 0.15s ease;
	}

	.ball {
		display: grid;
		flex: none;
		place-items: center;
		width: 3.5rem;
		height: 3.5rem;
		border-radius: 50%;
		background: var(--surface-brand);
		color: var(--brand);
		font-size: 1.25rem;
		font-weight: 650;
		transition:
			background-color 0.15s ease,
			color 0.15s ease;
	}

	.ball :global(svg) {
		width: 1.625rem;
		height: 1.625rem;
		stroke-width: 1.75;
	}

	.text {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		padding-block-start: 0.25rem;
	}

	.label {
		font-size: 1.125rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		line-height: 1.3;
		color: var(--text-heading);
	}

	.description {
		font-size: 1rem;
		line-height: 1.5;
		color: var(--text-subtle);
	}

	/* Compact: balls in a grid, the label underneath, no frame. Two to a row
	   on a phone, as many as fit on a wider screen. */
	.compact {
		grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
		gap: 1.5rem 0.75rem;
	}

	.compact .card {
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		padding: 0.5rem;
		border: 0;
		background: none;
		text-align: center;
	}

	.compact .ball {
		width: 4.75rem;
		height: 4.75rem;
	}

	.compact .ball :global(svg) {
		width: 2rem;
		height: 2rem;
	}

	.compact .text {
		padding: 0;
	}

	.compact .label {
		font-size: 1rem;
		text-wrap: balance;
	}

	/* Pressed on a touch screen, hovered with a mouse: the ball fills in. */
	.card:active .ball {
		background: var(--brand);
		color: var(--on-brand);
	}

	.card:focus-visible {
		outline: 3px solid var(--ring);
		outline-offset: 2px;
	}

	@media (hover: hover) and (pointer: fine) {
		.card:hover .ball {
			background: var(--brand);
			color: var(--on-brand);
		}

		.card:hover .label {
			text-decoration: underline;
			text-decoration-thickness: 1px;
			text-underline-offset: 0.2em;
		}

		.cards:not(.compact) .card:hover {
			border-color: var(--decor);
		}
	}

	@media (min-width: 40rem) {
		.cards:not(.compact) {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
