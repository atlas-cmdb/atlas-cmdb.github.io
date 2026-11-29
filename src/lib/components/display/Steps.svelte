<script lang="ts">
	import Icon from '../icons/Icon.svelte';
	import type { IconName } from '../icons/icons';

	interface Step {
		icon: IconName;
		title: string;
		description: string;
	}

	interface Props {
		items: Step[];
	}

	let { items }: Props = $props();
</script>

<ol class="steps">
	{#each items as step, index (step.title)}
		<li>
			<div class="marker">
				<span class="number">{index + 1}</span>
				<Icon icon={step.icon} size="1.25rem" />
			</div>
			<h3>{step.title}</h3>
			<p>{step.description}</p>
		</li>
	{/each}
</ol>

<style lang="scss">
	@use 'mixins' as *;

	.steps {
		display: grid;
		gap: var(--space-8);
		padding: 0;
		list-style: none;
		counter-reset: step;

		@include min-width(md) {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: var(--space-6);
		}
	}

	li {
		position: relative;
		display: grid;
		align-content: start;
		gap: var(--space-3);

		// A line to the next step, on wide screens.
		@include min-width(md) {
			&:not(:last-child)::after {
				content: '';
				position: absolute;
				inset-block-start: 1.5rem;
				inset-inline: 4.25rem calc(var(--space-6) * -1);
				block-size: 1px;
				background: linear-gradient(90deg, var(--color-primary), transparent);
				opacity: 0.6;
			}
		}
	}

	.marker {
		position: relative;
		display: inline-grid;
		place-items: center;
		inline-size: 3rem;
		block-size: 3rem;
		border: 1px solid color-mix(in oklab, var(--color-primary) 45%, var(--color-border));
		border-radius: var(--radius-md);
		background: var(--color-surface);
		color: var(--color-primary-strong);
	}

	.number {
		position: absolute;
		inset-block-start: -0.55rem;
		inset-inline-end: -0.55rem;
		display: grid;
		place-items: center;
		inline-size: 1.35rem;
		block-size: 1.35rem;
		border-radius: 50%;
		background: var(--color-primary);
		color: var(--color-on-primary);
		font-size: 0.75rem;
		font-weight: 700;
	}

	p {
		color: var(--color-text-secondary);
	}
</style>
