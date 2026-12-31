<script lang="ts">
	/**
	 * A pelvis from the front: the two iliac wings, the sacrum between them and
	 * the pubic arch below. For pelvic complaints; Lucide has no pelvis.
	 */
	import LineIcon, { type IconNode } from '#lib/components/LineIcon.svelte';

	const node: IconNode = [
		['path', { d: 'M9.5 10C8.5 7 6 5.5 2 6c-.5 3.5 1 6.5 4 7.5' }],
		['path', { d: 'M14.5 10c1-3 3.5-4.5 7.5-4 .5 3.5-1 6.5-4 7.5' }],
		['path', { d: 'M9.5 10h5L13 15h-2z' }],
		[
			'path',
			{ d: 'M6 13.5C6 17 8 20 10.5 20c.8 0 1.2-.5 1.5-1.2.3.7.7 1.2 1.5 1.2 2.5 0 4.5-3 4.5-6.5' }
		]
	];
</script>

<LineIcon {node} />
