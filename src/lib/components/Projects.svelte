<script lang="ts">
	import ProjectCard from './ProjectCard.svelte';
	import GithubIcon from './icons/GithubIcon.svelte';
	import { projects } from '$lib/data/projects';
</script>

<section id="projects" class="mx-auto max-w-4xl scroll-mt-20 px-6 py-16">
	<div class="flex items-end justify-between gap-4">
		<div>
			<h2 class="text-2xl font-bold tracking-tight text-fg">Projects</h2>
			<p class="mt-1 text-muted">A selection of things I've built.</p>
		</div>
		<a
			href="https://github.com/FS-Frost"
			target="_blank"
			rel="noopener noreferrer"
			class="hidden items-center gap-2 text-sm text-muted transition-colors hover:text-fg sm:inline-flex"
		>
			<GithubIcon size={16} />
			All repositories
		</a>
	</div>

	<div class="mt-8 grid gap-4 sm:grid-cols-2">
		{#each projects as project (project.name)}
			<ProjectCard {project} />
		{/each}
	</div>
</section>
