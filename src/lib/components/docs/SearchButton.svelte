<script lang="ts">
	import Icon from '../icons/Icon.svelte';
	import { searchDialog } from '../../docs/search-dialog.svelte';

	interface Props {
		label?: string;
		/** The big one on the overview. */
		large?: boolean;
	}

	let { label = 'Search the docs', large = false }: Props = $props();
</script>

<button
	class={['search', { large }]}
	type="button"
	aria-haspopup="dialog"
	aria-keyshortcuts="/ Control+K Meta+K"
	onclick={() => (searchDialog.open = true)}
>
	<Icon icon="search" />
	<span>{label}</span>
	<kbd aria-hidden="true">/</kbd>
</button>

<style lang="scss">
	@use 'mixins' as *;

	.search {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		inline-size: 100%;
		min-block-size: 2.75rem;
		padding: var(--space-2) var(--space-4);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		color: var(--color-text-secondary);
		font-size: var(--font-size-small);
		text-align: start;
		cursor: pointer;
		@include focus-ring;

		&:hover {
			border-color: var(--color-primary);
		}
	}

	.large {
		min-block-size: 3.5rem;
		padding-inline: var(--space-6);
		border-radius: var(--radius-lg);
		font-size: var(--font-size-body);
		box-shadow: var(--shadow-raised);
	}

	span {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	kbd {
		display: none;
		padding: 0 0.45rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		font-family: var(--font-family-code);
		font-size: 0.75rem;

		// Only where there is a keyboard to press it on.
		@media (hover: hover) and (pointer: fine) {
			display: block;
		}
	}
</style>
