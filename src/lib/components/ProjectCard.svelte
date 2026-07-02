<script lang="ts">
	import { ExternalLink } from '@lucide/svelte';
	import GithubIcon from './icons/GithubIcon.svelte';
	import type { Project } from '$lib/data/projects';

	let { project }: { project: Project } = $props();
</script>

<article
	class="group flex h-full flex-col rounded-lg border border-border bg-surface p-5 transition-colors hover:border-fg/30"
>
	<div class="flex items-start justify-between gap-3">
		<h3 class="font-semibold tracking-tight text-fg">{project.name}</h3>
		<div class="flex items-center gap-1 text-muted">
			<a
				href={project.repoUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="transition-colors hover:text-fg"
				aria-label={`${project.name} source on GitHub`}
				title="Source"
			>
				<GithubIcon size={18} />
			</a>
			{#if project.liveUrl}
				<a
					href={project.liveUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="transition-colors hover:text-fg"
					aria-label={`${project.name} live demo`}
					title="Live demo"
				>
					<ExternalLink size={18} />
				</a>
			{/if}
		</div>
	</div>

	<p class="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

	<ul class="mt-4 flex flex-wrap gap-1.5">
		{#each project.stack as tech (tech)}
			<li
				class="rounded border border-border px-2 py-0.5 text-xs font-medium text-fg/70"
			>
				{tech}
			</li>
		{/each}
	</ul>
</article>
