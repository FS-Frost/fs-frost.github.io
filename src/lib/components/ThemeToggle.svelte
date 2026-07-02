<script lang="ts">
	import { Sun, Moon } from '@lucide/svelte';
	import { theme, toggleTheme } from '$lib/theme.svelte';
</script>

<button
	type="button"
	onclick={toggleTheme}
	class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted transition-colors hover:text-fg hover:border-fg/30"
	aria-label={theme.value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
	title="Toggle theme"
>
	{#if theme.value === 'dark'}
		<Sun size={18} />
	{:else}
		<Moon size={18} />
	{/if}
</button>
