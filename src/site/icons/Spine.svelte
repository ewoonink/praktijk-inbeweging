<script lang="ts">
	/**
	 * A spine from the front: four vertebrae, growing towards the bottom, each
	 * with its transverse processes. For neck, back and shoulder complaints;
	 * Lucide has no spine.
	 */
	import LineIcon, { type IconNode } from '#lib/components/LineIcon.svelte';

	const node: IconNode = [
		['rect', { x: '10', y: '2', width: '4', height: '2.5', rx: '1' }],
		['rect', { x: '9.5', y: '7', width: '5', height: '2.5', rx: '1' }],
		['rect', { x: '9.5', y: '12', width: '5', height: '2.5', rx: '1' }],
		['rect', { x: '9', y: '17', width: '6', height: '3', rx: '1' }],
		[
			'path',
			{
				d: 'M7.5 3.5h2.5M14 3.5h2.5M6.5 8.5h3M14.5 8.5h3M6.5 13.5h3M14.5 13.5h3M6 18.5h3M15 18.5h3'
			}
		]
	];
</script>

<LineIcon {node} />
