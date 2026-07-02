import { browser } from '$app/environment';

export type Theme = 'light' | 'dark';

/**
 * Reactive theme state.
 *
 * Initialized to a fixed default so server-rendered and first client render
 * agree (clean hydration, no mismatch regardless of the OS preference). The
 * real theme — already applied to <html> by the anti-FOUC script in app.html —
 * is adopted right after mount via `syncTheme()`.
 */
export const theme = $state<{ value: Theme }>({ value: 'light' });

/** Adopt whatever theme the anti-FOUC script already applied to the document. */
export function syncTheme(): void {
	if (!browser) return;
	theme.value = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function toggleTheme(): void {
	const next: Theme = theme.value === 'dark' ? 'light' : 'dark';
	theme.value = next;
	if (!browser) return;
	document.documentElement.classList.toggle('dark', next === 'dark');
	localStorage.setItem('theme', next);
}
