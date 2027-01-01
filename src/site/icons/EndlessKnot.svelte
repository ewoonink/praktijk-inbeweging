<script lang="ts">
	/**
	 * The endless knot: one band without beginning or end, woven through itself.
	 * For haptotherapy; Lucide has no knot.
	 *
	 * The band passes over and under itself in turn at nine crossings. It is
	 * drawn as the nine pieces between the places where it goes under, and the
	 * gaps there are what makes it look woven. So that they stay open at the size
	 * of an icon, the line is thinner than that of the other icons and its ends
	 * are straight instead of round.
	 */
	import LineIcon, { type IconNode } from '#lib/components/LineIcon.svelte';

	const strands = [
		'M13.2 5.4L14.7 3.9L12 1.2L9.3 3.9L13.5 8.1',
		'M10.8 7.8L7.8 10.8',
		'M5.4 13.2L3.9 14.7L6.6 17.4L10.8 13.2',
		'M8.1 8.1L6.6 6.6L3.9 9.3L8.1 13.5',
		'M10.5 10.5L13.5 13.5',
		'M10.5 15.9L14.7 20.1L12 22.8L9.3 20.1L10.8 18.6',
		'M13.2 16.2L16.2 13.2',
		'M18.6 10.8L20.1 9.3L17.4 6.6L13.2 10.8',
		'M15.9 10.5L20.1 14.7L17.4 17.4L15.9 15.9'
	];

	const node: IconNode = [
		['path', { d: strands.join(''), 'stroke-width': '1.5', 'stroke-linecap': 'butt' }]
	];
</script>

<LineIcon {node} />
