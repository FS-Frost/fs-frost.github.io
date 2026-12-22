<script lang="ts">
	import { t } from '$lib/lang.svelte';
	import { reveal } from '$lib/reveal';
</script>

<section id="skills" class="scroll-mt-20 border-t border-border bg-surface/40">
	<div class="mx-auto max-w-4xl px-6 py-16">
		<div use:reveal>
			<h2 class="text-2xl font-bold tracking-tight text-fg">{t().skills.heading}</h2>
			<p class="mt-1 text-muted">{t().skills.subtitle}</p>
		</div>

		<div class="mt-8 grid gap-8 sm:grid-cols-2">
			{#each t().skills.groups as group, i (group.title)}
				<div use:reveal={{ delay: (i % 2) * 90 }}>
					<h3 class="text-sm font-semibold tracking-wide text-muted uppercase">
						{group.title}
					</h3>
					<ul class="mt-3 flex flex-wrap gap-2">
						{#each group.items as item (item)}
							<li class="rounded-md border border-border bg-bg px-3 py-1 text-sm text-fg">
								{item}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>
