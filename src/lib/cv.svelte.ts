import { browser } from '$app/environment';
import { profile } from '$lib/data/profile';

export type CvAction = 'view' | 'download';

/**
 * Reactive state for the CV "generation" overlay. A short, purely cosmetic
 * animation whose progress bar climbs 0→100 in irregular random jumps before
 * the real file is opened or downloaded. The overlay derives which section
 * ("step") is active from `progress`.
 */
export const cvState = $state<{
	active: boolean;
	action: CvAction | null;
	progress: number;
	done: boolean;
}>({ active: false, action: null, progress: 0, done: false });

let timers: ReturnType<typeof setTimeout>[] = [];
const clearTimers = () => {
	for (const id of timers) clearTimeout(id);
	timers = [];
};

/** Open (new tab) or download the CV via a synthetic anchor click. */
function performAction(action: CvAction): void {
	if (!browser) return;
	const a = document.createElement('a');
	a.href = profile.cvUrl;
	if (action === 'download') {
		a.download = `CV ${profile.name}.pdf`;
	} else {
		a.target = '_blank';
		a.rel = 'noopener noreferrer';
	}
	document.body.appendChild(a);
	a.click();
	a.remove();
}

/**
 * Play the generation animation over `stepCount` steps, then perform the
 * action. Skips the animation entirely for reduced-motion users or on the
 * server, doing the action immediately.
 */
export function startCvGeneration(action: CvAction, stepCount: number): void {
	if (!browser) {
		performAction(action);
		return;
	}
	const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
	clearTimers();
	if (reduce || stepCount <= 0) {
		performAction(action);
		return;
	}

	cvState.active = true;
	cvState.action = action;
	cvState.progress = 0;
	cvState.done = false;

	// Baseline ~= the old fixed timing, jittered by ±1s so each run differs.
	const base = (stepCount > 0 ? stepCount + 1 : 6) * 300;
	const total = Math.max(800, base + (Math.random() * 2 - 1) * 1000);

	// Random schedule: N ticks at random times, each jumping the bar to a
	// random (monotonically increasing) percentage. Sorting keeps both time
	// and progress moving forward while the step sizes stay irregular.
	const ticks = 10 + Math.floor(Math.random() * 8);
	const times = Array.from({ length: ticks }, () => Math.random()).sort((a, b) => a - b);
	const percents = Array.from({ length: ticks }, () => Math.random()).sort((a, b) => a - b);
	const pMax = percents[percents.length - 1] || 1;
	for (let k = 0; k < ticks; k++) {
		const at = times[k] * total;
		const pct = Math.round((percents[k] / pMax) * 100);
		timers.push(setTimeout(() => (cvState.progress = pct), at));
	}

	timers.push(
		setTimeout(() => {
			cvState.progress = 100;
			cvState.done = true;
		}, total)
	);
	timers.push(setTimeout(() => performAction(action), total + 300));
	timers.push(setTimeout(closeCv, total + 850));
}

export function closeCv(): void {
	clearTimers();
	cvState.active = false;
	cvState.action = null;
	cvState.progress = 0;
	cvState.done = false;
}
