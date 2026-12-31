<script lang="ts">
	/**
	 * A knee from the front: the end of the thighbone widening into its two
	 * condyles, the kneecap in front of the joint, and below it the shinbone
	 * with the fibula beside it. For elbow, wrist, knee and ankle complaints;
	 * Lucide has no joint, only a bone.
	 */
	import LineIcon, { type IconNode } from '#lib/components/LineIcon.svelte';

	const node: IconNode = [
		['path', { d: 'M10 2v4c0 1.5-4 2.5-4 5.5 0 .8.7 1.5 1.5 1.5h3.2' }],
		['path', { d: 'M14 2v4c0 1.5 4 2.5 4 5.5 0 .8-.7 1.5-1.5 1.5h-3.2' }],
		['circle', { cx: '12', cy: '11.5', r: '2' }],
		['path', { d: 'M10 22v-2.5c0-1.5-2.5-2-2.5-3.5h9c0 1.5-2.5 2-2.5 3.5V22' }],
		['path', { d: 'M17 19v3' }]
	];
</script>

<LineIcon {node} />
