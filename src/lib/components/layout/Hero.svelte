<script lang="ts">
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';

	interface Props {
		/** Where the product stands, e.g. "Available soon": a pill with a pulsing dot before the eyebrow. */
		status?: string;
		eyebrow?: string;
		title: string;
		lead: string;
		/** Calls to action, usually `Button`s. */
		actions?: Snippet;
		/** The product shot, beside the text on wide screens and under it on small ones. */
		media?: Snippet;
		/** Under everything, e.g. `Stats`. */
		footer?: Snippet;
	}

	let { status, eyebrow, title, lead, actions, media, footer }: Props = $props();
</script>

<section class="hero" aria-labelledby="hero-title">
	<Container>
		<div class={['layout', media && 'with-media']}>
			<div class="content">
				{#if status || eyebrow}
					<div class="badges">
						{#if status}<p class="status"><span class="dot" aria-hidden="true"></span>{status}</p>{/if}
						{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
					</div>
				{/if}
				<h1 id="hero-title">{title}</h1>
				<p class="lead">{lead}</p>
				{#if actions}
					<div class="actions">{@render actions()}</div>
				{/if}
			</div>
			{#if media}
				<div class="media">{@render media()}</div>
			{/if}
		</div>
		{#if footer}
			<div class="footer">{@render footer()}</div>
		{/if}
	</Container>
</section>

<style lang="scss">
	@use 'mixins' as *;

	.hero {
		position: relative;
		isolation: isolate;
		overflow: clip;
		// Starts under the transparent sticky navbar.
		margin-block-start: -4.25rem;
		padding-block: calc(4.25rem + clamp(2.5rem, 1rem + 6vw, 6rem)) var(--space-8);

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
					60rem 34rem at 10% -10%,
					color-mix(in oklab, var(--color-primary) 30%, transparent),
					transparent 70%
				),
				radial-gradient(
					48rem 30rem at 95% 10%,
					color-mix(in oklab, var(--color-accent) 18%, transparent),
					transparent 70%
				);
		}

		&::after {
			background-image:
				linear-gradient(var(--color-border) 1px, transparent 1px),
				linear-gradient(90deg, var(--color-border) 1px, transparent 1px);
			background-size: 3rem 3rem;
			mask-image: radial-gradient(ellipse 80% 70% at 40% 0%, black, transparent 75%);
			opacity: 0.45;
		}
	}

	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-12);
		align-items: center;

		&.with-media {
			@include min-width(lg) {
				grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
			}
		}
	}

	.content {
		display: grid;
		justify-items: start;
		gap: var(--space-6);
		max-inline-size: 40rem;
	}

	.badges {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.status {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-1) var(--space-3);
		border: 1px solid color-mix(in oklab, var(--color-accent) 45%, transparent);
		border-radius: var(--radius-pill);
		background: color-mix(in oklab, var(--color-accent) 14%, transparent);
		color: color-mix(in oklab, var(--color-accent) 70%, var(--color-text));
		font-size: var(--font-size-small);
		font-weight: 600;
	}

	.dot {
		position: relative;
		inline-size: 0.5rem;
		block-size: 0.5rem;
		border-radius: 50%;
		background: var(--color-accent);

		&::after {
			content: '';
			position: absolute;
			inset: 0;
			border-radius: inherit;
			background: inherit;
			@include motion {
				animation: pulse 2s var(--ease-out) infinite;
			}
		}
	}

	@keyframes pulse {
		to {
			scale: 2.6;
			opacity: 0;
		}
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
			var(--color-text) 35%,
			color-mix(in oklab, var(--color-primary) 75%, var(--color-text))
		);
		background-clip: text;
		color: transparent;
	}

	.lead {
		color: var(--color-text-secondary);
		font-size: var(--font-size-lead);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin-block-start: var(--space-2);
	}

	.media {
		position: relative;

		// A glow behind the product shot.
		&::before {
			content: '';
			position: absolute;
			inset: 8% 4% -6%;
			z-index: -1;
			border-radius: var(--radius-lg);
			background: linear-gradient(
				135deg,
				color-mix(in oklab, var(--color-primary) 45%, transparent),
				color-mix(in oklab, var(--color-accent) 30%, transparent)
			);
			filter: blur(48px);
			opacity: 0.55;
		}

		@include min-width(lg) {
			// Tilted towards the text, flat again on hover.
			perspective: 1600px;

			> :global(*) {
				transform: rotateY(-8deg) rotateX(3deg);
				transform-origin: left center;
				@include motion {
					transition: transform 600ms var(--ease-out);
				}
			}

			&:hover > :global(*) {
				transform: none;
			}
		}
	}

	.footer {
		margin-block-start: clamp(3rem, 2rem + 4vw, 5rem);
	}
</style>
