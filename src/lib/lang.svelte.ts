import { browser } from '$app/environment';
import { en } from './i18n/en';
import { es } from './i18n/es';
import type { Messages } from './i18n/messages';

export type Lang = 'es' | 'en';

/**
 * Reactive language state.
 *
 * Initialized to Spanish so server-rendered and first client render agree
 * (the prerendered HTML is Spanish). A returning visitor who chose English
 * has that preference adopted right after mount via `syncLang()`.
 */
export const lang = $state<{ value: Lang }>({ value: 'es' });

/**
 * Active message dictionary for the current language.
 *
 * A function (not exported `$derived` — Svelte disallows that from a module).
 * Reading it inside markup / `$derived` tracks `lang.value`, so the UI updates
 * reactively when the language changes.
 */
export function t(): Messages {
	return lang.value === 'es' ? es : en;
}

/** Adopt the language saved in localStorage, once the DOM is hydrated. */
export function syncLang(): void {
	if (!browser) return;
	const stored = localStorage.getItem('lang');
	const next: Lang = stored === 'en' ? 'en' : 'es';
	lang.value = next;
	document.documentElement.lang = next;
}

export function toggleLang(): void {
	const next: Lang = lang.value === 'es' ? 'en' : 'es';
	lang.value = next;
	if (!browser) return;
	document.documentElement.lang = next;
	localStorage.setItem('lang', next);
}
