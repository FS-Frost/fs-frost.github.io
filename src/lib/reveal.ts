import type { Action } from 'svelte/action';

/**
 * Scroll-reveal: fade + slide an element up as it enters the viewport.
 *
 * - Skips entirely for `prefers-reduced-motion` users.
 * - Elements already on screen at mount are shown instantly (no flash, no
 *   animation) — only elements scrolled into view later animate.
 * - Content stays visible without JS: the hidden state is applied by this
 *   client-side action, never in the prerendered HTML.
 *
 * `delay` (ms) staggers items in a list; `y` is the slide distance in px.
 */
export const reveal: Action<HTMLElement, { delay?: number; y?: number } | undefined> = (
	node,
	params
) => {
	const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
	if (reduce) return;

	const delay = params?.delay ?? 0;
	const y = params?.y ?? 14;

	// Already in view at mount → show as-is, no animation (avoids flash).
	const rect = node.getBoundingClientRect();
	if (rect.top < window.innerHeight && rect.bottom > 0) return;

	node.style.opacity = '0';
	node.style.transform = `translateY(${y}px) scale(0.985)`;
	node.style.willChange = 'opacity, transform';
	node.style.transition = `opacity 600ms ease-out ${delay}ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;

	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				node.style.opacity = '1';
				node.style.transform = 'none';
				// Drop the compositing hint once the entrance finishes.
				node.addEventListener('transitionend', () => (node.style.willChange = ''), {
					once: true
				});
				io.unobserve(node);
			}
		},
		{ threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
	);
	io.observe(node);

	return { destroy: () => io.disconnect() };
};
