<script lang="ts">
	interface Stat {
		value: string;
		label: string;
	}

	interface Props {
		items: Stat[];
	}

	let { items }: Props = $props();
</script>

<dl class="stats">
	{#each items as item (item.label)}
		<div class="stat">
			<dt>{item.label}</dt>
			<dd>{item.value}</dd>
		</div>
	{/each}
</dl>

<style lang="scss">
	@use 'mixins' as *;

	.stats {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1px;
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-border); // the 1px gaps draw the dividers

		@include min-width(md) {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	.stat {
		display: flex;
		flex-direction: column-reverse; // value above its label, label first for screen readers
		gap: var(--space-1);
		padding: var(--space-6);
		background: color-mix(in oklab, var(--color-surface) 85%, transparent);
	}

	dd {
		font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2rem);
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	dt {
		color: var(--color-text-secondary);
		font-size: var(--font-size-small);
	}
</style>
