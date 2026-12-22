import { browser } from '$app/environment';

/** Available root font-size steps, as percentages of the browser default. */
export const LEVELS = [90, 100, 112, 125] as const;

/** Index into `LEVELS`. Defaults to 100% (index 1). */
export const fontScale = $state<{ index: number }>({ index: 1 });

function apply(pct: number): void {
	document.documentElement.style.fontSize = pct + '%';
}

/** Adopt the saved font size, once the DOM is hydrated. */
export function syncFontScale(): void {
	if (!browser) return;
	const stored = Number(localStorage.getItem('fontScale'));
	const idx = LEVELS.indexOf(stored as (typeof LEVELS)[number]);
	fontScale.index = idx >= 0 ? idx : 1;
	apply(LEVELS[fontScale.index]);
}

function setIndex(i: number): void {
	const clamped = Math.max(0, Math.min(LEVELS.length - 1, i));
	fontScale.index = clamped;
	if (!browser) return;
	apply(LEVELS[clamped]);
	localStorage.setItem('fontScale', String(LEVELS[clamped]));
}

export function decreaseFont(): void {
	setIndex(fontScale.index - 1);
}

export function increaseFont(): void {
	setIndex(fontScale.index + 1);
}

export function resetFont(): void {
	setIndex(1);
}
