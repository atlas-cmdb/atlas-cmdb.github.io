<script lang="ts">
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';

	interface Props {
		title: string;
		description: string;
		/** Usually `Button`s. */
		actions: Snippet;
	}

	let { title, description, actions }: Props = $props();
</script>

<section class="cta" aria-labelledby="cta-title">
	<Container>
		<div class="panel">
			<h2 id="cta-title">{title}</h2>
			<p>{description}</p>
			<div class="actions">{@render actions()}</div>
		</div>
	</Container>
</section>

<style lang="scss">
	.cta {
		// The section above already ends with its own spacing.
		padding-block: 0 var(--space-section);
	}

	.panel {
		position: relative;
		isolation: isolate;
		display: grid;
		justify-items: center;
		gap: var(--space-4);
		overflow: hidden;
		padding: clamp(2.5rem, 1.5rem + 5vw, 5rem) var(--space-6);
		border: 1px solid color-mix(in oklab, var(--color-primary) 35%, var(--color-border));
		border-radius: calc(var(--radius-lg) * 1.5);
		background:
			radial-gradient(
				40rem 20rem at 50% 0%,
				color-mix(in oklab, var(--color-primary) 22%, transparent),
				transparent 70%
			),
			var(--color-surface);
		text-align: center;
	}

	h2 {
		max-inline-size: 36rem;
	}

	p {
		max-inline-size: 36rem;
		color: var(--color-text-secondary);
		font-size: var(--font-size-lead);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-3);
		margin-block-start: var(--space-2);
	}
</style>
