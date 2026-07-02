<script lang="ts">
	import { FileDown, Eye } from '@lucide/svelte';
	import { experience } from '$lib/data/experience';
	import { profile } from '$lib/data/profile';
</script>

<section id="experience" class="mx-auto max-w-4xl scroll-mt-20 px-6 py-16">
	<div class="flex items-end justify-between gap-4">
		<div>
			<h2 class="text-2xl font-bold tracking-tight text-fg">Experience</h2>
			<p class="mt-1 text-muted">Where I've been working.</p>
		</div>
		<div class="flex items-center gap-4">
			<a
				href={profile.cvUrl}
				download={`CV ${profile.name}.pdf`}
				class="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
			>
				<FileDown size={16} />
				CV
			</a>
			<a
				href={profile.cvUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
			>
				<Eye size={16} />
				View
			</a>
		</div>
	</div>

	<ol class="mt-8 space-y-8 border-l border-border pl-6">
		{#each experience as item (item.role + item.company)}
			<li class="relative">
				<span
					class="absolute top-1.5 -left-[1.6rem] h-3 w-3 rounded-full border-2 border-bg bg-accent"
					aria-hidden="true"
				></span>
				<div class="flex flex-wrap items-baseline justify-between gap-x-3">
					<h3 class="font-semibold text-fg">
						{item.role}
						<span class="font-normal text-muted">·</span>
						{#if item.companyUrl}
							<a
								href={item.companyUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="text-accent hover:underline">{item.company}</a
							>
						{:else}
							<span>{item.company}</span>
						{/if}
					</h3>
					<span class="text-sm text-muted">{item.period}</span>
				</div>
				<p class="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
			</li>
		{/each}
	</ol>
</section>
