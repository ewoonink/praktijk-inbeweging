<script lang="ts">
	/**
	 * Shows the site in any of the palettes in `#site/theme.css`, on the real
	 * pages, so colours are chosen by looking at the site rather than at
	 * swatches. It stays in the site for good, so a new palette can always be
	 * tried before it becomes the default.
	 *
	 * Visitors never see it: it only appears after a page is opened with
	 * `?kleuren` in the URL (e.g. `/?kleuren`), and stays for that browser tab
	 * until it is closed with its × button. `?kleuren=<palette>` (e.g.
	 * `/?kleuren=groen-blauw`) opens straight in that palette, so one can be
	 * sent as a link. It renders nothing on the server, so the prerendered HTML
	 * is untouched, and it only ever changes the page for the person using it.
	 *
	 * Without a choice no button is pressed and the page shows the default —
	 * the palette that carries `:root` in `theme.css` — so this list never has
	 * to say which one that is. A new palette is a block in `theme.css` and an
	 * entry here, with the same id.
	 */
	import X from '@lucide/svelte/icons/x';
	import { onMount } from 'svelte';

	const palettes = [
		{ id: 'salie-zand', label: 'Saliegroen + zand' },
		{ id: 'diepgroen-terracotta', label: 'Diepgroen + terracotta' },
		{ id: 'groen-blauw', label: 'Groen + zachtblauw' },
		{ id: 'zeegroen-zand', label: 'Zeegroen (logo) + zand' },
		{ id: 'olijf-oker', label: 'Olijfgroen + oker' },
		{ id: 'mos-lavendel', label: 'Mosgroen + lavendel' },
		{ id: 'eucalyptus-perzik', label: 'Eucalyptus + perzik' },
		{ id: 'bosgroen-steen', label: 'Bosgroen + steengrijs' }
	];

	let visible = $state(false);
	/** The palette being looked at; `null` for the default. */
	let current = $state<string | null>(null);

	// Browser storage can be missing or refuse (private mode, blocked site
	// data); the switcher then still works for the page that is open.
	function read(key: string): string | null {
		try {
			return sessionStorage.getItem(key);
		} catch {
			return null;
		}
	}

	function write(key: string, value: string | null): void {
		try {
			if (value === null) sessionStorage.removeItem(key);
			else sessionStorage.setItem(key, value);
		} catch {
			// Not remembered across a reload; nothing else is lost.
		}
	}

	// Once, on load. An effect would also re-run on every choice and read the
	// previous choice back from storage over it.
	onMount(() => {
		const params = new URLSearchParams(location.search);
		const asked = params.has('kleuren');
		const requested = palettes.find((palette) => palette.id === params.get('kleuren'));

		if (asked) write('kleuren', '1');
		visible = asked || read('kleuren') === '1';
		current = requested?.id ?? read('palet');
	});

	$effect(() => {
		if (!visible) return;

		if (current) document.documentElement.dataset.palette = current;
		else delete document.documentElement.dataset.palette;
		write('palet', current);
	});

	// Back to the site as visitors see it: no bar, the default palette, and
	// nothing remembered for this tab.
	function close(): void {
		visible = false;
		current = null;
		delete document.documentElement.dataset.palette;
		write('kleuren', null);
		write('palet', null);
	}
</script>

{#if visible}
	<div class="switcher" role="group" aria-labelledby="kleuren-titel">
		<span class="title" id="kleuren-titel">Kleuren</span>
		{#each palettes as palette (palette.id)}
			<button
				type="button"
				aria-pressed={current === palette.id}
				onclick={() => (current = palette.id)}
			>
				<span class="swatch" data-palette={palette.id} aria-hidden="true"></span>
				<span class="name">{palette.label}</span>
			</button>
		{/each}
		<button type="button" class="close" aria-label="Kleurenbalk sluiten" onclick={close}>
			<X aria-hidden="true" />
		</button>
	</div>
{/if}

<style>
	.switcher {
		position: fixed;
		inset-inline: 0.75rem;
		bottom: max(0.75rem, env(safe-area-inset-bottom));
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.375rem;
		width: fit-content;
		max-width: calc(100% - 1.5rem);
		padding: 0.375rem;
		border: 1px solid var(--rule);
		border-radius: 1rem;
		background: var(--surface-page);
		box-shadow: 0 8px 24px oklch(0 0 0 / 15%);
	}

	/* Says what the swatches are for, also on a phone where their names are
	   hidden. */
	.title {
		padding-inline: 0.5rem 0.25rem;
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--text-heading);
	}

	button {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		padding-inline: 0.75rem;
		border-radius: 0.75rem;
		font-size: 0.875rem;
		color: var(--text-body);
	}

	/* Last in the row, set apart from the palettes. */
	.close {
		justify-content: center;
		width: 44px;
		margin-inline-start: auto;
		padding: 0;
		color: var(--text-subtle);
	}

	.close :global(svg) {
		width: 1.125rem;
		height: 1.125rem;
	}

	@media (hover: hover) and (pointer: fine) {
		button:hover {
			background: var(--surface-tinted);
		}
	}

	button[aria-pressed='true'] {
		background: var(--surface-tinted);
		font-weight: 600;
	}

	/* On a phone only the swatches show, in one row, so the switcher covers as
	   little of the page as possible. The names stay for screen readers. */
	.name {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	@media (min-width: 40rem) {
		.name {
			position: static;
			width: auto;
			height: auto;
			overflow: visible;
			clip-path: none;
		}
	}

	/* The two colours of each palette side by side. The swatch carries its own
	   `data-palette`, so it is computed from that palette's numbers — the same
	   formulas as `--brand` and `--decor` in light mode. */
	.swatch {
		width: 1.75rem;
		height: 1rem;
		border-radius: 999px;
		background: linear-gradient(
			90deg,
			oklch(var(--green-lightness) var(--green-chroma) var(--green-hue)) 50%,
			oklch(0.74 var(--second-chroma) var(--second-hue)) 50%
		);
	}
</style>
