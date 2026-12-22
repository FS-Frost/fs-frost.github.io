<script lang="ts">
	import { Sun, Moon } from '@lucide/svelte';
	import { theme, toggleTheme } from '$lib/theme.svelte';
	import { t } from '$lib/lang.svelte';
</script>

<button
	type="button"
	onclick={toggleTheme}
	class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted transition-colors hover:text-fg hover:border-fg/30"
	aria-label={theme.value === 'dark' ? t().theme.toLight : t().theme.toDark}
	title={t().theme.toggle}
>
	{#if theme.value === 'dark'}
		<Moon size={18} aria-hidden="true" />
	{:else}
		<Sun size={18} aria-hidden="true" />
	{/if}
</button>
