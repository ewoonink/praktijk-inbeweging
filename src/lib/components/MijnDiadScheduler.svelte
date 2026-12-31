<script lang="ts">
	/**
	 * The appointment widget of MijnDiad, the practice software: the visitor
	 * picks a treatment, a therapist, a day and a time and books it, without
	 * leaving the site. MijnDiad's own script draws the widget into the
	 * `.md-scheduler` div, reading the practice from `data-env`.
	 *
	 * That script starts every widget on the page once, when it runs, and leaves
	 * `window.mdSchedulerStarter` behind. SvelteKit navigates without reloading
	 * the page, so on a second visit to the page the script is already there and
	 * does not run again: then the widget is started through that object.
	 *
	 * The script is loaded here, after mount, so only the page with the widget
	 * pays for it. The prerendered HTML holds just the empty div.
	 */
	import { onMount } from 'svelte';

	type Props = {
		/** The practice's environment in MijnDiad: the subdomain of its client
		 * portal, `<env>.clientomgeving.nl`. */
		env: string;
		language?: string;
	};

	let { env, language = 'nl' }: Props = $props();

	const scriptUrl = 'https://public.mijndiad.nl/widgets/scheduler.js';
	const scriptId = 'md-scheduler-script';

	type SchedulerWindow = Window & {
		mdSchedulerStarter?: { startupSchedulers(): void };
	};

	onMount(() => {
		const starter = (window as SchedulerWindow).mdSchedulerStarter;
		if (starter) {
			starter.startupSchedulers();
			return;
		}

		// Still loading from an earlier visit: it starts this widget when it runs.
		if (document.getElementById(scriptId)) return;

		const script = document.createElement('script');
		script.id = scriptId;
		script.src = scriptUrl;
		document.body.appendChild(script);
	});
</script>

<div class="md-scheduler" data-env={env} data-language={language}></div>
