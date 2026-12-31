<script lang="ts">
	/**
	 * The contact page: first how to make an appointment and where the practice
	 * is — from `practice.ts`, the same source as the footer and the structured
	 * data — with a map, then the page's own text (route, questions).
	 *
	 * The map is Google Maps, embedded directly as was chosen. It loads Google's
	 * own scripts and cookies in the visitor's browser; `loading="lazy"` at
	 * least keeps it from slowing down the page before it is scrolled into view.
	 */
	import MapPin from '@lucide/svelte/icons/map-pin';
	import Mail from '@lucide/svelte/icons/mail';
	import Phone from '@lucide/svelte/icons/phone';
	import Page from '#lib/components/Page.svelte';
	import Prose from '#lib/components/Prose.svelte';
	import { seoTitleOf, titleOf, type ContentPage } from '#lib/content/index.ts';
	import BookingButton from '#site/components/BookingButton.svelte';
	import { addressLine, phoneInternational, practice } from '#site/practice.ts';

	type Props = {
		page: ContentPage;
	};

	let { page }: Props = $props();

	const Body = $derived(page.component);

	const query = encodeURIComponent(addressLine);
	const mapUrl = `https://www.google.com/maps?q=${query}&output=embed`;
	const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
</script>

<Page title={titleOf(page)} seoTitle={seoTitleOf(page)} description={page.meta.description}>
	<div class="contact">
		<section class="block" aria-labelledby="afspraak">
			<h2 id="afspraak">Afspraak maken</h2>
			<p>Plan zelf online je afspraak, op een moment dat jou uitkomt.</p>
			<BookingButton />
		</section>

		<section class="block" aria-labelledby="adres">
			<h2 id="adres">Adres en contact</h2>
			<address>
				<p class="row">
					<MapPin aria-hidden="true" />
					<span>
						{practice.name}<br />
						{practice.address.building}<br />
						{practice.address.street}<br />
						{practice.address.postalCode}
						{practice.address.city}
					</span>
				</p>
				<p class="row">
					<Phone aria-hidden="true" />
					<a href="tel:{phoneInternational}">{practice.phone}</a>
				</p>
				<p class="row">
					<Mail aria-hidden="true" />
					<a href="mailto:{practice.email}">{practice.email}</a>
				</p>
			</address>
			<p class="directions"><a href={directionsUrl}>Plan je route in Google Maps</a></p>
		</section>
	</div>

	<iframe
		class="map"
		title="Kaart met de ligging van {practice.name}, {addressLine}"
		src={mapUrl}
		loading="lazy"
		referrerpolicy="no-referrer-when-downgrade"
	></iframe>

	<div class="text">
		<Prose>
			<Body />
		</Prose>
	</div>
</Page>

<style>
	.contact {
		display: grid;
		gap: 1rem;
		margin-block-start: 1.5rem;
	}

	.block {
		padding: 1.25rem;
		border: 1px solid var(--rule);
		border-radius: 1.25rem;
		background: var(--surface-page);
	}

	.block:first-child {
		background: var(--surface-tinted);
	}

	/* Deviations from the site's h2 and paragraph: a card heading is a step
	   smaller than one in running text, and the short lines in a card (an
	   address, a phone number) get a little more air (1.6 against 1.5). */
	h2 {
		font-size: 1.25rem;
	}

	.block > p,
	address p {
		line-height: 1.6;
	}

	.block > p {
		margin-block: 0.5rem 1.25rem;
	}

	address {
		margin-block-start: 0.75rem;
		font-style: normal;
	}

	.row {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		min-height: 44px;
		padding-block: 0.375rem;
	}

	.row :global(svg) {
		flex: none;
		width: 1.25rem;
		height: 1.25rem;
		margin-block-start: 0.2rem;
		color: var(--brand);
	}

	.block > .directions {
		margin-block: 0.5rem 0;
	}

	.directions a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
	}

	.map {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 3;
		margin-block-start: 1rem;
		border: 1px solid var(--rule);
		border-radius: 1.25rem;
		background: var(--surface-tinted);
	}

	/* Deviation from the site's h2 in running text: the page's text is a few
	   sections (route, questions) whose h3s follow the h2 straight away, and
	   with the standard 0.25rem under it the h2 sat pressed onto them. A little
	   more space under it lets it read as the heading of the whole section. */
	.text :global(.prose h2) {
		margin-block-end: 0.75rem;
	}

	@media (min-width: 40rem) {
		.contact {
			grid-template-columns: 1fr 1fr;
		}

		.map {
			aspect-ratio: 16 / 9;
		}
	}
</style>
