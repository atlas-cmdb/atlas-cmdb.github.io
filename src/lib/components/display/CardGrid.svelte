<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** Narrowest a card may get before the grid drops a column. */
		minCardWidth?: string;
		children: Snippet;
	}

	let { minCardWidth = '18rem', children }: Props = $props();
</script>

<!-- As many columns as fit; cards size to the grid, not to the viewport (container queries). -->
<ul class="grid" style:--min-card-width={minCardWidth}>
	{@render children()}
</ul>

<style lang="scss">
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--min-card-width)), 1fr));
		gap: var(--space-4);
		padding: 0;
		list-style: none;

		> :global(li) {
			display: grid;
			container-type: inline-size;
		}
	}
</style>
