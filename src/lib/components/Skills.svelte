<script lang="ts">
	import { skills } from '$lib/data/skills';
</script>

<section id="skills" class="scroll-mt-20 border-t border-border bg-surface/40">
	<div class="mx-auto max-w-4xl px-6 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-fg">Skills</h2>
		<p class="mt-1 text-muted">Tools and technologies I work with.</p>

		<div class="mt-8 grid gap-8 sm:grid-cols-2">
			{#each skills as group (group.title)}
				<div>
					<h3 class="text-sm font-semibold tracking-wide text-muted uppercase">
						{group.title}
					</h3>
					<ul class="mt-3 flex flex-wrap gap-2">
						{#each group.items as item (item)}
							<li
								class="rounded-md border border-border bg-bg px-3 py-1 text-sm text-fg/90"
							>
								{item}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>
