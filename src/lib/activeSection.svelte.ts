import { browser } from '$app/environment';

/**
 * Shared scroll-spy state: the id of the section currently crossing the middle
 * of the viewport. A single `IntersectionObserver` (set up once from the
 * layout) feeds both the side index and the top nav.
 */
export const activeSection = $state<{ id: string }>({ id: 'about' });

/**
 * Observe the given section ids and keep `activeSection.id` in sync.
 * Returns a cleanup function (disconnects the observer).
 */
export function observeSections(ids: string[]): () => void {
	if (!browser) return () => {};

	const els = ids
		.map((id) => document.getElementById(id))
		.filter((el): el is HTMLElement => el !== null);

	// Root shrunk to a thin band near the vertical middle: a section is active
	// while it crosses that band.
	const obs = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) activeSection.id = entry.target.id;
			}
		},
		{ rootMargin: '-45% 0px -50% 0px', threshold: 0 }
	);

	els.forEach((el) => obs.observe(el));
	return () => obs.disconnect();
}
