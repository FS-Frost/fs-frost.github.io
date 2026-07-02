<script lang="ts">
	import ThemeToggle from './ThemeToggle.svelte';
	import { profile } from '$lib/data/profile';

	const links = [
		{ label: 'About', href: '#about' },
		{ label: 'Projects', href: '#projects' },
		{ label: 'Skills', href: '#skills' },
		{ label: 'Experience', href: '#experience' }
	];
</script>

<header
	class="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur supports-[backdrop-filter]:bg-bg/60"
>
	<nav class="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-6">
		<a href="#top" class="font-semibold tracking-tight text-fg">
			{profile.alias}
		</a>

		<div class="flex items-center gap-1">
			<ul class="hidden items-center gap-1 sm:flex">
				{#each links as link (link.href)}
					<li>
						<a
							href={link.href}
							class="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
			<ThemeToggle />
		</div>
	</nav>
</header>
