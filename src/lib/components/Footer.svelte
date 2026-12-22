<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { t } from '$lib/lang.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="border-t border-border">
	<div
		class="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row"
	>
		<p>© {year} {profile.name} · {profile.alias}</p>

		<div class="flex items-center gap-4">
			{#each profile.socials as social (social.key)}
				<a
					href={social.href}
					target="_blank"
					rel="noopener noreferrer"
					class="transition-colors hover:text-fg"
				>
					{t().profile.socials[social.key]}
				</a>
			{/each}
		</div>
	</div>
	<p class="pb-6 text-center text-xs text-muted">{t().footer.builtWith}</p>
</footer>
