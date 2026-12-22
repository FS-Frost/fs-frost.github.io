<script lang="ts">
	import ThemeToggle from './ThemeToggle.svelte';
	import LanguageToggle from './LanguageToggle.svelte';
	import FontSizeControl from './FontSizeControl.svelte';
	import { profile } from '$lib/data/profile';
	import { t } from '$lib/lang.svelte';
	import { activeSection } from '$lib/activeSection.svelte';

	const links = $derived([
		{ label: t().nav.about, href: '#about' },
		{ label: t().nav.experience, href: '#experience' },
		{ label: t().nav.projects, href: '#projects' },
		{ label: t().nav.skills, href: '#skills' }
	]);
</script>

<header
	class="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur supports-[backdrop-filter]:bg-bg/60"
>
	<nav
		aria-label={t().a11y.mainNav}
		class="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-6"
	>
		<a href="#top" class="font-semibold tracking-tight text-fg">
			{profile.name}
		</a>

		<div class="flex items-center gap-1">
			<ul class="hidden items-center gap-1 sm:flex">
				{#each links as link (link.href)}
					{@const isActive = link.href === '#' + activeSection.id}
					<li>
						<a
							href={link.href}
							aria-current={isActive ? 'true' : undefined}
							class="rounded-md px-3 py-2 text-sm transition-colors hover:text-fg {isActive
								? 'text-fg'
								: 'text-muted'}"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
			<FontSizeControl />
			<LanguageToggle />
			<ThemeToggle />
		</div>
	</nav>
</header>
