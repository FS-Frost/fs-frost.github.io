<script lang="ts">
	import { MapPin, FileDown, ArrowDown, Eye } from '@lucide/svelte';
	import { profile } from '$lib/data/profile';
</script>

<section id="about" class="mx-auto max-w-4xl scroll-mt-20 px-6 pt-20 pb-16 sm:pt-28">
	<p class="mb-3 flex items-center gap-2 text-sm text-muted">
		<MapPin size={16} />
		{profile.location}
	</p>

	<h1 class="text-4xl font-bold tracking-tight text-fg sm:text-5xl">
		{profile.name}
	</h1>
	<p class="mt-2 text-xl font-medium text-accent">{profile.role}</p>
	<p class="mt-4 max-w-2xl text-lg text-muted">{profile.tagline}</p>

	<div class="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-fg/90">
		{#each profile.bio as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>

	<div class="mt-8 flex flex-wrap items-center gap-3">
		<a
			href="#projects"
			class="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
		>
			View projects
			<ArrowDown size={16} />
		</a>
		<a
			href={profile.cvUrl}
			download={`CV ${profile.name}.pdf`}
			class="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-fg/30"
		>
			<FileDown size={16} />
			Download CV
		</a>
		<a
			href={profile.cvUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-fg/30"
		>
			<Eye size={16} />
			View CV
		</a>
	</div>

	<div class="mt-8 flex flex-wrap items-center gap-2">
		{#each profile.socials as social (social.label)}
			{@const Icon = social.icon}
			<a
				href={social.href}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted transition-colors hover:text-fg hover:border-fg/30"
				aria-label={social.label}
				title={social.label}
			>
				<Icon size={18} />
			</a>
		{/each}
	</div>
</section>
