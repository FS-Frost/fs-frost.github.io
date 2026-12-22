<script lang="ts">
	import {
		fontScale,
		LEVELS,
		decreaseFont,
		resetFont,
		increaseFont
	} from '$lib/fontScale.svelte';
	import { t } from '$lib/lang.svelte';

	const baseClass =
		'inline-flex h-9 items-center justify-center rounded-md border border-border text-muted transition-colors hover:text-fg hover:border-fg/30 disabled:opacity-40 disabled:pointer-events-none';
</script>

<div class="hidden items-center gap-1 sm:flex" role="group" aria-label={t().a11y.fontControls}>
	<button
		type="button"
		onclick={decreaseFont}
		disabled={fontScale.index === 0}
		class="{baseClass} w-8 text-xs font-semibold"
		aria-label={t().a11y.fontSmaller}
		title={t().a11y.fontSmaller}
	>
		A−
	</button>
	<button
		type="button"
		onclick={resetFont}
		disabled={fontScale.index === 1}
		class="{baseClass} w-8 text-sm font-semibold"
		aria-label={t().a11y.fontReset}
		title={t().a11y.fontReset}
	>
		A
	</button>
	<button
		type="button"
		onclick={increaseFont}
		disabled={fontScale.index === LEVELS.length - 1}
		class="{baseClass} w-8 text-base font-semibold"
		aria-label={t().a11y.fontLarger}
		title={t().a11y.fontLarger}
	>
		A+
	</button>
</div>
