<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import Skills from '$lib/components/Skills.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import { profile } from '$lib/data/profile';
</script>

<svelte:head>
	<title>{profile.name} — {profile.role}</title>
	<meta
		name="description"
		content={`${profile.name} (${profile.alias}) — ${profile.role} based in ${profile.location}. ${profile.tagline}`}
	/>
	<meta property="og:title" content={`${profile.name} — ${profile.role}`} />
	<meta property="og:description" content={profile.tagline} />
	<meta property="og:type" content="website" />
</svelte:head>

<Hero />
<Projects />
<Skills />
<Experience />
