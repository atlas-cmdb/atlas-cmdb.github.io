<script lang="ts">
	interface Props {
		id?: string;
		/** Small label above the title. */
		eyebrow?: string;
		title: string;
		description?: string;
	}

	let { id, eyebrow, title, description }: Props = $props();
</script>

<header>
	{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
	<h2 {id}>{title}</h2>
	{#if description}<p class="description">{description}</p>{/if}
</header>

<style lang="scss">
	header {
		display: grid;
		gap: var(--space-3);
		max-inline-size: 42rem;
		margin-block-end: var(--space-8);
	}

	.eyebrow {
		color: var(--color-primary-strong);
		font-size: var(--font-size-small);
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.description {
		color: var(--color-text-secondary);
		font-size: var(--font-size-lead);
	}
</style>
