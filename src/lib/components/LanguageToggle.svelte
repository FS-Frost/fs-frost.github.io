<script lang="ts">
	import { t, toggleLang } from '$lib/lang.svelte';
</script>

<button
	type="button"
	onclick={toggleLang}
	class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-xs font-semibold text-muted transition-colors hover:text-fg hover:border-fg/30"
	aria-label={t().langToggle.switchTo}
	title={t().langToggle.switchTo}
>
	{t().langToggle.label}
</button>
