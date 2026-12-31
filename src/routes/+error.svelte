<script lang="ts">
	/**
	 * Shown for an unknown URL — Netlify serves `404.html` with a 404 status and
	 * the router renders this inside the root layout — and for any other error.
	 * It keeps the header and links to the home page, so a visitor who lands on
	 * a dead link still finds their way, and `noindex` keeps it out of search results.
	 *
	 * The text is chosen by status rather than taken from `page.error.message`:
	 * in production SvelteKit replaces the message of an unexpected error with
	 * an English "Internal Error".
	 */
	import { page } from '$app/state';
	import Page from '#lib/components/Page.svelte';
	import Prose from '#lib/components/Prose.svelte';

	const notFound = $derived(page.status === 404);
</script>

<Page title={notFound ? 'Pagina niet gevonden' : 'Er ging iets mis'} noindex>
	<Prose>
		<p>
			{notFound
				? 'Deze pagina bestaat niet (meer). Misschien is het adres veranderd of bevat de link een typfout.'
				: 'Deze pagina kon niet worden geladen. Probeer het later nog eens.'}
		</p>
		<p><a href="/">Naar de homepage</a></p>
	</Prose>
</Page>
