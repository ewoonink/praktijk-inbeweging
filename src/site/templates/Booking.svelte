<script lang="ts">
	/**
	 * The appointment page: the heading, the page's own text if it has any, and
	 * the MijnDiad appointment widget, where the visitor books without leaving
	 * the site. No call to action below it, unlike the other templates: the
	 * page is the call to action. Only the phone number and e-mail address, for
	 * whoever cannot get through the widget, a visitor or an AI agent.
	 *
	 * The widget is drawn in the browser, after its script has loaded, so the
	 * footer would jump down when it appears. The room it takes when it opens
	 * (the list of treatments) is kept free in advance, which keeps that shift
	 * small.
	 */
	import MijnDiadScheduler from '#lib/components/MijnDiadScheduler.svelte';
	import Page from '#lib/components/Page.svelte';
	import Prose from '#lib/components/Prose.svelte';
	import { seoTitleOf, titleOf, type ContentPage } from '#lib/content/index.ts';
	import { phoneInternational, practice } from '#site/practice.ts';

	type Props = {
		page: ContentPage;
	};

	let { page }: Props = $props();

	const Body = $derived(page.component);
</script>

<Page title={titleOf(page)} seoTitle={seoTitleOf(page)} description={page.meta.description}>
	<Prose>
		<Body />
	</Prose>

	<div class="scheduler">
		<MijnDiadScheduler env={practice.mijnDiadEnvironment} />
	</div>

	<!-- `prose`: running text, so its links are underlined. -->
	<p class="help prose">
		Lukt online plannen niet? Bel <a href="tel:{phoneInternational}">{practice.phone}</a>
		of mail <a href="mailto:{practice.email}">{practice.email}</a>.
	</p>
</Page>

<style>
	.scheduler {
		min-height: 30rem;
		margin-block-start: 1.5rem;
	}

	.help {
		margin-block-start: 1.5rem;
	}

	/* Phone numbers and addresses do not break in the middle. */
	.help a {
		white-space: nowrap;
	}
</style>
