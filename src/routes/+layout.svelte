<script lang="ts">
	import { onMount } from 'svelte';
	import '../app.css';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { syncTheme } from '$lib/theme.svelte';

	let { children } = $props();

	// Adopt the theme the anti-FOUC script applied, once the DOM is hydrated.
	onMount(syncTheme);
</script>

<div id="top" class="flex min-h-screen flex-col">
	<Nav />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
