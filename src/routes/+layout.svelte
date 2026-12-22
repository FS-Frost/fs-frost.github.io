<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	import '../app.css';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import CvGeneration from '$lib/components/CvGeneration.svelte';
	import { syncTheme } from '$lib/theme.svelte';
	import { lang, syncLang } from '$lib/lang.svelte';
	import { syncFontScale } from '$lib/fontScale.svelte';
	import { observeSections } from '$lib/activeSection.svelte';
	import { t } from '$lib/lang.svelte';

	let { children } = $props();

	// Adopt the theme the anti-FOUC script applied, once the DOM is hydrated.
	onMount(syncTheme);
	// Adopt the saved language preference, once the DOM is hydrated.
	onMount(syncLang);
	// Adopt the saved font size, once the DOM is hydrated.
	onMount(syncFontScale);
	// Scroll-spy: keep the active section in sync for the nav and side index.
	onMount(() => observeSections(['about', 'experience', 'projects', 'skills']));

	// Keep <html lang> in sync with the reactive language state.
	$effect(() => {
		if (browser) document.documentElement.lang = lang.value;
	});
</script>

<a
	href="#main-content"
	class="sr-only rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
>
	{t().a11y.skipToContent}
</a>

<div id="top" class="flex min-h-screen flex-col">
	<Nav />
	<main id="main-content" class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>

<CvGeneration />
