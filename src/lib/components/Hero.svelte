<script lang="ts">
	import { MapPin, FileDown, ArrowDown, Eye } from '@lucide/svelte';
	import { profile } from '$lib/data/profile';
	import { t } from '$lib/lang.svelte';
	import { startCvGeneration } from '$lib/cv.svelte';
</script>

<section id="about" class="mx-auto max-w-4xl scroll-mt-20 px-6 pt-20 pb-16 sm:pt-28">
	<p class="intro mb-3 flex items-center gap-2 text-sm text-muted">
		<MapPin size={16} aria-hidden="true" />
		{t().profile.location}
	</p>

	<h1 class="intro text-4xl font-bold tracking-tight text-fg sm:text-5xl" style="animation-delay: 60ms">
		{profile.name}
	</h1>
	<p class="intro mt-2 text-xl font-medium text-accent" style="animation-delay: 120ms">
		{t().profile.role}
	</p>
	<p class="intro mt-4 max-w-2xl text-lg text-muted" style="animation-delay: 180ms">
		{t().profile.tagline}
	</p>

	<div
		class="intro mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-fg/90"
		style="animation-delay: 240ms"
	>
		{#each t().profile.bio as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>

	<div class="intro mt-8 flex flex-wrap items-center gap-3" style="animation-delay: 300ms">
		<a
			href="#projects"
			class="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
		>
			{t().hero.viewProjects}
			<ArrowDown size={16} aria-hidden="true" />
		</a>
		<button
			type="button"
			onclick={() => startCvGeneration('download', t().cv.steps.length)}
			class="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-fg/30"
		>
			<FileDown size={16} aria-hidden="true" />
			{t().hero.downloadCv}
		</button>
		<button
			type="button"
			onclick={() => startCvGeneration('view', t().cv.steps.length)}
			class="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-fg/30"
		>
			<Eye size={16} aria-hidden="true" />
			{t().hero.viewCv}
		</button>
	</div>

	<div class="intro mt-8 flex flex-wrap items-center gap-2" style="animation-delay: 360ms">
		{#each profile.socials as social (social.key)}
			{@const Icon = social.icon}
			{@const label = t().profile.socials[social.key]}
			<a
				href={social.href}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted transition-colors hover:text-fg hover:border-fg/30"
				aria-label={label}
				title={label}
			>
				<Icon size={18} aria-hidden="true" />
			</a>
		{/each}
	</div>
</section>
