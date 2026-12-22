<script lang="ts">
	import ProjectCard from './ProjectCard.svelte';
	import GithubIcon from './icons/GithubIcon.svelte';
	import { Wrench } from '@lucide/svelte';
	import { projects } from '$lib/data/projects';
	import { t } from '$lib/lang.svelte';
	import { reveal } from '$lib/reveal';
</script>

<section id="projects" class="mx-auto max-w-4xl scroll-mt-20 px-6 py-16">
	<div class="flex items-end justify-between gap-4" use:reveal>
		<div>
			<h2 class="text-2xl font-bold tracking-tight text-fg">{t().projects.heading}</h2>
			<p class="mt-1 text-muted">{t().projects.subtitle}</p>
		</div>
		<div class="hidden items-center gap-5 sm:flex">
			<a
				href="https://fs-frost.github.io/mai-tools/"
				target="_blank"
				rel="noopener noreferrer"
				class="items-center gap-2 text-sm text-muted transition-colors hover:text-fg sm:inline-flex"
			>
				<Wrench size={16} />
				{t().projects.moreTools}
			</a>
			<a
				href="https://github.com/FS-Frost"
				target="_blank"
				rel="noopener noreferrer"
				class="items-center gap-2 text-sm text-muted transition-colors hover:text-fg sm:inline-flex"
			>
				<GithubIcon size={16} />
				{t().projects.allRepos}
			</a>
		</div>
	</div>

	<div class="mt-8 grid gap-4 sm:grid-cols-2">
		{#each projects as project, i (project.name)}
			<div use:reveal={{ delay: (i % 2) * 90 }}>
				<ProjectCard {project} />
			</div>
		{/each}
	</div>

	<div class="mt-6 flex flex-wrap items-center gap-5 sm:hidden">
		<a
			href="https://fs-frost.github.io/mai-tools/"
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
		>
			<Wrench size={16} />
			{t().projects.moreTools}
		</a>
		<a
			href="https://github.com/FS-Frost"
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
		>
			<GithubIcon size={16} />
			{t().projects.allRepos}
		</a>
	</div>
</section>
