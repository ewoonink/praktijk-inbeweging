<script lang="ts">
	/**
	 * A figure on one leg, lifting the other knee, with a small arc for the
	 * movement: an exercise for strength and balance with nothing but your own
	 * body, which is what the physiotherapy page is about. Lucide has none.
	 */
	import LineIcon, { type IconNode } from '#lib/components/LineIcon.svelte';

	const node: IconNode = [
		['circle', { cx: '10.5', cy: '3.5', r: '1.75' }],
		['path', { d: 'M10.5 7v7' }],
		['path', { d: 'm10.5 8.5-3 3.5M10.5 8.5l3-2' }],
		['path', { d: 'M10.5 14v7.5' }],
		['path', { d: 'M10.5 14H15v4.5' }],
		['path', { d: 'M18.5 15.5a4 4 0 0 0-1-4.5' }]
	];
</script>

<LineIcon {node} />
