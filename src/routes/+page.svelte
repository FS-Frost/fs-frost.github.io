<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import Skills from '$lib/components/Skills.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import SectionIndex from '$lib/components/SectionIndex.svelte';
	import { profile } from '$lib/data/profile';
	import { t } from '$lib/lang.svelte';
</script>

<svelte:head>
	<title>{profile.name} — {t().profile.role}</title>
	<meta
		name="description"
		content={`${profile.name} (${profile.alias}) — ${t().profile.role} · ${t().profile.location}. ${t().profile.tagline}`}
	/>
	<meta property="og:title" content={`${profile.name} — ${t().profile.role}`} />
	<meta property="og:description" content={t().profile.tagline} />
	<meta property="og:type" content="website" />
</svelte:head>

<SectionIndex />

<Hero />
<Experience />
<Projects />
<Skills />
