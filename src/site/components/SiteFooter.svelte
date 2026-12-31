<script lang="ts">
	/**
	 * The one footer the site has. Rendered once in the root layout, so every
	 * page closes the same way: the practice with its address and phone number,
	 * and the registrations that show a visitor — and a search engine — that
	 * this is a registered physiotherapist.
	 */
	import { phoneInternational, practice } from '#site/practice.ts';

	const year = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="inner">
		<div class="block">
			<p class="name">{practice.name}</p>
			<p>{practice.tagline}<br />{practice.therapist.name}</p>
			<address>
				<p>
					{practice.address.building}<br />
					{practice.address.street}<br />
					{practice.address.postalCode}
					{practice.address.city}
				</p>
				<p class="contact">
					<a href="tel:{phoneInternational}">{practice.phone}</a><br />
					<a href="mailto:{practice.email}">{practice.email}</a>
				</p>
			</address>
		</div>

		<div class="block">
			<p class="heading">Registraties</p>
			<ul>
				<li>BIG-register: {practice.registrations.big}</li>
				<li>KNGF-register Fysiotherapie en Manuele therapie: {practice.registrations.kngf}</li>
			</ul>
		</div>
	</div>

	<p class="line">© {year} {practice.name}</p>
</footer>

<style>
	/* `margin-block-start: auto` keeps the footer against the bottom of the
	   screen while the page is shorter than it; the layout makes the column
	   that does the pushing. */
	.site-footer {
		margin-block-start: auto;
		border-block-start: 1px solid var(--rule);
		font-size: 0.9375rem;
		line-height: 1.6;
		color: var(--text-subtle);
	}

	/* Deviation from the site's paragraph: smaller and quieter, on purpose.
	   The footer is reference, not reading. Its paragraphs follow the footer
	   rather than the site's paragraph size. */
	p {
		font-size: inherit;
		line-height: inherit;
	}

	.inner {
		display: grid;
		gap: 2rem;
		box-sizing: content-box;
		max-width: var(--page-max, 72rem);
		margin-inline: auto;
		padding: 2.5rem var(--page-gutter, 1.25rem) 0;
	}

	.name {
		font-size: 1.0625rem;
		font-weight: 650;
		color: var(--text-heading);
	}

	.heading {
		margin-block-end: 0.25rem;
		font-weight: 600;
		color: var(--text-heading);
	}

	address {
		margin-block-start: 0.75rem;
		font-style: normal;
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* Deviation from the 44px tap target, on every screen: the footer's links
	   sit at its line height (24px), like the lines of the address. At 44px
	   apart the phone number and e-mail address read as two loose lines. 24px
	   is still the WCAG 2.2 AA minimum, and both are also in the appointment
	   band above the footer. */
	.contact {
		margin-block-start: 0.75rem;
	}

	.line {
		box-sizing: content-box;
		max-width: var(--page-max, 72rem);
		margin-inline: auto;
		padding: 0.75rem var(--page-gutter, 1.25rem) 1.5rem;
		font-size: 0.875rem;
		color: var(--text-meta);
	}

	@media (min-width: 48rem) {
		.inner {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
