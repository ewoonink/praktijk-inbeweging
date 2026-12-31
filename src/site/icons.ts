/**
 * The icons a page can name in its frontmatter (`icon: hand`), shown in the
 * round "balls" wherever the page is listed. A fixed set rather than all of
 * Lucide: only these end up in the bundle, and a CMS can offer them as a
 * choice later. Lucide's icons keep Lucide's names, so they are easy to look
 * up; the ones in `./icons/` are drawn for this site, in the same line style,
 * for pictures Lucide does not have.
 *
 * `#site/content.ts` fails the build on a name that is not in this list.
 */

import type { Component } from 'svelte';
import Hand from '@lucide/svelte/icons/hand';
import Layers from '@lucide/svelte/icons/layers';
import RefreshCcw from '@lucide/svelte/icons/refresh-ccw';
import Wind from '@lucide/svelte/icons/wind';
import Knee from './icons/Knee.svelte';
import KneeLift from './icons/KneeLift.svelte';
import Lungs from './icons/Lungs.svelte';
import Pelvis from './icons/Pelvis.svelte';
import Spine from './icons/Spine.svelte';
import WarriorTwo from './icons/WarriorTwo.svelte';

export const icons: Record<string, Component> = {
	hand: Hand,
	knee: Knee,
	'knee-lift': KneeLift,
	layers: Layers,
	lungs: Lungs,
	pelvis: Pelvis,
	'refresh-ccw': RefreshCcw,
	spine: Spine,
	'warrior-2': WarriorTwo,
	wind: Wind
};

export function iconOf(name: string | undefined): Component | undefined {
	return name ? icons[name] : undefined;
}
