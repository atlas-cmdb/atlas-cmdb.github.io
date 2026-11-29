<script lang="ts">
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';

	interface Props {
		eyebrow?: string;
		title: string;
		lead: string;
		/** Calls to action, usually `Button`s. */
		actions?: Snippet;
	}

	let { eyebrow, title, lead, actions }: Props = $props();
</script>

<section class="hero" aria-labelledby="hero-title">
	<Container>
		<div class="content">
			{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
			<h1 id="hero-title">{title}</h1>
			<p class="lead">{lead}</p>
			{#if actions}
				<div class="actions">{@render actions()}</div>
			{/if}
		</div>
	</Container>
</section>

<style lang="scss">
	@use 'mixins' as *;

	.hero {
		position: relative;
		isolation: isolate;
		overflow: clip;
		padding-block: clamp(4rem, 2rem + 10vw, 9rem) var(--space-4);

		// A soft glow in the brand colours, and a faint grid that fades out.
		&::before,
		&::after {
			content: '';
			position: absolute;
			inset: 0;
			z-index: -1;
			pointer-events: none;
		}

		&::before {
			background:
				radial-gradient(
					60rem 30rem at 15% -10%,
					color-mix(in oklab, var(--color-primary) 28%, transparent),
					transparent 70%
				),
				radial-gradient(
					40rem 24rem at 90% 0%,
					color-mix(in oklab, var(--color-accent) 16%, transparent),
					transparent 70%
				);
		}

		&::after {
			background-image:
				linear-gradient(var(--color-border) 1px, transparent 1px),
				linear-gradient(90deg, var(--color-border) 1px, transparent 1px);
			background-size: 3rem 3rem;
			mask-image: radial-gradient(ellipse 70% 60% at 30% 0%, black, transparent 75%);
			opacity: 0.5;
		}
	}

	.content {
		display: grid;
		justify-items: start;
		gap: var(--space-6);
		max-inline-size: 48rem;
	}

	.eyebrow {
		padding: var(--space-1) var(--space-3);
		border: 1px solid color-mix(in oklab, var(--color-primary) 40%, transparent);
		border-radius: var(--radius-pill);
		background: var(--color-primary-soft);
		color: var(--color-primary-strong);
		font-size: var(--font-size-small);
		font-weight: 500;
	}

	h1 {
		background: linear-gradient(
			100deg,
			var(--color-text) 30%,
			color-mix(in oklab, var(--color-primary) 70%, var(--color-text))
		);
		background-clip: text;
		color: transparent;
	}

	.lead {
		max-inline-size: 38rem;
		color: var(--color-text-secondary);
		font-size: var(--font-size-lead);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin-block-start: var(--space-2);
	}
</style>
