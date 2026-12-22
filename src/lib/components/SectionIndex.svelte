<script lang="ts">
	import { t } from '$lib/lang.svelte';
	import { activeSection } from '$lib/activeSection.svelte';

	/** Section anchors in page order — mirror the ids used by each section. */
	const items = $derived([
		{ id: 'about', label: t().nav.about },
		{ id: 'experience', label: t().nav.experience },
		{ id: 'projects', label: t().nav.projects },
		{ id: 'skills', label: t().nav.skills }
	]);
</script>

<nav
	aria-label={t().a11y.sectionIndex}
	class="fixed top-1/2 left-6 z-40 hidden -translate-y-1/2 flex-col gap-4 lg:flex"
>
	{#each items as item (item.id)}
		{@const isActive = activeSection.id === item.id}
		<a
			href={`#${item.id}`}
			aria-label={item.label}
			aria-current={isActive ? 'true' : undefined}
			class="group flex items-center gap-3"
		>
			<span
				class="h-2 w-2 shrink-0 rounded-full transition-all {isActive
					? 'scale-125 bg-accent'
					: 'bg-border group-hover:bg-fg/40'}"
			></span>
			<span
				class="text-sm whitespace-nowrap transition-all duration-200 {isActive
					? 'text-fg opacity-100'
					: 'text-muted opacity-0 group-hover:opacity-100'}"
			>
				{item.label}
			</span>
		</a>
	{/each}
</nav>
