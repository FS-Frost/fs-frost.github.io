<script lang="ts">
	import { FileDown, Eye } from '@lucide/svelte';
	import { experience } from '$lib/data/experience';
	import { t } from '$lib/lang.svelte';
	import { startCvGeneration } from '$lib/cv.svelte';
	import { reveal } from '$lib/reveal';
</script>

<section id="experience" class="mx-auto max-w-4xl scroll-mt-20 px-6 py-16">
	<div class="flex items-end justify-between gap-4" use:reveal>
		<div>
			<h2 class="text-2xl font-bold tracking-tight text-fg">{t().experience.heading}</h2>
			<p class="mt-1 text-muted">{t().experience.subtitle}</p>
		</div>
		<div class="flex items-center gap-4">
			<button
				type="button"
				onclick={() => startCvGeneration('download', t().cv.steps.length)}
				class="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
			>
				<FileDown size={16} aria-hidden="true" />
				{t().experience.cv}
			</button>
			<button
				type="button"
				onclick={() => startCvGeneration('view', t().cv.steps.length)}
				class="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
			>
				<Eye size={16} aria-hidden="true" />
				{t().experience.view}
			</button>
		</div>
	</div>

	<ol class="mt-8 space-y-8 border-l border-border pl-6">
		{#each experience as item, i (item.company)}
			{@const info = t().experience.items[i]}
			<li class="relative" use:reveal={{ delay: i * 90 }}>
				<span
					class="absolute top-1.5 -left-[1.6rem] h-3 w-3 rounded-full border-2 border-bg bg-accent"
					aria-hidden="true"
				></span>
				<div class="flex flex-wrap items-baseline justify-between gap-x-3">
					<h3 class="font-semibold text-fg">
						{info.role}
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
					<span class="text-sm text-muted">{info.period}</span>
				</div>
				<p class="mt-2 text-sm leading-relaxed text-muted">{info.summary}</p>
				{#if info.highlights?.length}
					<p class="mt-3 text-sm font-semibold text-fg">{t().experience.highlightsLabel}</p>
					<ul class="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
						{#each info.highlights as highlight (highlight.name)}
							<li><span class="font-semibold text-fg">{highlight.name}:</span> {highlight.description}</li>
						{/each}
					</ul>
				{/if}
			</li>
		{/each}
	</ol>
</section>
