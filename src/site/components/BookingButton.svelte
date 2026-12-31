<script lang="ts">
	/**
	 * The call to action of the whole site: a link to the practice's
	 * online agenda at MijnDiad, where clients plan their own appointment. One
	 * component, so every button goes to the same place and looks the same.
	 */
	import CalendarCheck from '@lucide/svelte/icons/calendar-check';
	import { practice } from '#site/practice.ts';

	const agenda = `https://${practice.mijnDiadEnvironment}.clientomgeving.nl/afspraak-maken`;

	type Props = {
		label?: string;
		/** `compact` fits in the header; `large` stands on its own in a band. */
		size?: 'compact' | 'large';
		/** The calendar icon; left out where every pixel counts, on a narrow phone. */
		icon?: boolean;
	};

	let { label = 'Plan hier je afspraak', size = 'large', icon = true }: Props = $props();
</script>

<a class="booking {size}" href={agenda}>
	{#if icon}
		<CalendarCheck aria-hidden="true" />
	{/if}
	{label}
</a>

<style>
	.booking {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		border-radius: 999px;
		background: var(--brand);
		color: var(--on-brand);
		font-weight: 600;
		text-decoration: none;
		white-space: nowrap;
		transition: background-color 0.15s ease;
	}

	.booking :global(svg) {
		flex: none;
		width: 1.25em;
		height: 1.25em;
	}

	.compact {
		min-height: 44px;
		padding-inline: 1rem;
		font-size: 0.9375rem;
	}

	.large {
		min-height: 52px;
		padding-inline: 1.5rem;
		font-size: 1.0625rem;
	}

	.booking:active {
		background: var(--brand-strong);
	}

	.booking:focus-visible {
		outline: 3px solid var(--ring);
		outline-offset: 3px;
	}

	@media (hover: hover) and (pointer: fine) {
		.booking:hover {
			background: var(--brand-strong);
		}
	}
</style>
