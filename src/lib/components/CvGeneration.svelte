<script lang="ts">
	import { FileText, Check, Loader, Circle } from '@lucide/svelte';
	import { cvState, closeCv } from '$lib/cv.svelte';
	import { t } from '$lib/lang.svelte';

	const steps = $derived(t().cv.steps);
	const progress = $derived(Math.round(cvState.progress));
	// Which section is "in progress" is derived from the bar's position.
	const currentStep = $derived(
		steps.length ? Math.min(steps.length, Math.floor(cvState.progress / (100 / steps.length))) : 0
	);
</script>

<svelte:window onkeydown={(e) => cvState.active && e.key === 'Escape' && closeCv()} />

{#if cvState.active}
	<div
		class="fixed inset-0 z-[200] flex items-center justify-center p-6"
		role="dialog"
		aria-modal="true"
		aria-label={t().cv.generating}
	>
		<!-- Backdrop: a real button so click-to-dismiss stays accessible. -->
		<button
			type="button"
			class="absolute inset-0 cursor-default bg-black/50 backdrop-blur-sm"
			style="animation: cv-fade 150ms ease-out"
			aria-label={t().cv.close}
			onclick={closeCv}
		></button>

		<div
			class="relative w-full max-w-xs rounded-xl border border-border bg-surface p-6 shadow-2xl"
			style="animation: cv-pop 200ms cubic-bezier(0.16, 1, 0.3, 1)"
		>
			<div class="flex items-center gap-3">
				<span
					class="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent"
					aria-hidden="true"
				>
					{#if cvState.done}
						<Check size={20} />
					{:else}
						<FileText size={20} class="cv-pulse" />
					{/if}
				</span>
				<div>
					<p class="text-sm font-semibold text-fg">
						{cvState.done ? t().cv.ready : t().cv.generating}
					</p>
					<p class="text-xs text-muted">{`CV ${cvState.done ? '100' : progress}%`}</p>
				</div>
			</div>

			<!-- Progress bar. -->
			<div class="mt-4 h-1 overflow-hidden rounded-full bg-border">
				<div
					class="h-full rounded-full bg-accent transition-all duration-300 ease-out"
					style={`width: ${cvState.done ? 100 : progress}%`}
				></div>
			</div>

			<!-- Steps. -->
			<ul class="mt-4 space-y-2" aria-live="polite">
				{#each steps as step, i (step)}
					{@const state =
						cvState.done || i < currentStep
							? 'done'
							: i === currentStep
								? 'active'
								: 'pending'}
					<li
						class="flex items-center gap-2.5 text-sm transition-colors duration-200"
						class:text-fg={state === 'done' || state === 'active'}
						class:font-medium={state === 'active'}
						class:text-muted={state === 'pending'}
						class:opacity-50={state === 'pending'}
					>
						<span class="grid h-4 w-4 place-items-center" aria-hidden="true">
							{#if state === 'done'}
								<Check size={16} class="text-accent" />
							{:else if state === 'active'}
								<Loader size={16} class="cv-spin text-accent" />
							{:else}
								<Circle size={8} class="text-muted" />
							{/if}
						</span>
						<span>{step}{state === 'active' ? '…' : ''}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
{/if}

<style>
	@keyframes cv-fade {
		from {
			opacity: 0;
		}
	}
	@keyframes cv-pop {
		from {
			opacity: 0;
			transform: translateY(8px) scale(0.97);
		}
	}
	:global(.cv-spin) {
		animation: cv-rotate 0.8s linear infinite;
	}
	:global(.cv-pulse) {
		animation: cv-pulse-kf 1.2s ease-in-out infinite;
	}
	@keyframes cv-rotate {
		to {
			transform: rotate(360deg);
		}
	}
	@keyframes cv-pulse-kf {
		50% {
			opacity: 0.45;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		:global(.cv-spin),
		:global(.cv-pulse) {
			animation: none;
		}
	}
</style>
