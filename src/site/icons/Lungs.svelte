<script lang="ts">
	/**
	 * Lungs: the windpipe, the two bronchi and the two lobes. For hyperventilation
	 * and tension complaints; Lucide has no lungs, and its `wind` already stands
	 * for breathing therapy.
	 */
	import LineIcon, { type IconNode } from '#lib/components/LineIcon.svelte';

	const node: IconNode = [
		['path', { d: 'M12 3v7.5' }],
		['path', { d: 'M12 10.5c0 1.5-1 2.5-2.5 3M12 10.5c0 1.5 1 2.5 2.5 3' }],
		['path', { d: 'M9.5 7.5c-3.5 0-6 4.5-6 9.5 0 2 1 3.5 3 3.5 1.8 0 3-1.2 3-3z' }],
		['path', { d: 'M14.5 7.5c3.5 0 6 4.5 6 9.5 0 2-1 3.5-3 3.5-1.8 0-3-1.2-3-3z' }]
	];
</script>

<LineIcon {node} />
