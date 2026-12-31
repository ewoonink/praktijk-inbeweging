<script lang="ts">
	/**
	 * Warrior II (virabhadrasana II): arms out level, the front knee bent, the
	 * back leg straight. For yoga injuries; Lucide has no yoga pose.
	 */
	import LineIcon, { type IconNode } from '#lib/components/LineIcon.svelte';

	const node: IconNode = [
		['circle', { cx: '12', cy: '4', r: '1.5' }],
		['path', { d: 'M3 8.5h18' }],
		['path', { d: 'M12 8.5v5' }],
		['path', { d: 'M12 13.5 4.5 21' }],
		['path', { d: 'm12 13.5 5.5.5.5 7' }]
	];
</script>

<LineIcon {node} />
