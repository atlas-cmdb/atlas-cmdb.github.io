<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** The narrow measure, for running text. */
		narrow?: boolean;
		children: Snippet;
	}

	let { narrow = false, children }: Props = $props();
</script>

<div class={['container', narrow && 'narrow']}>
	{@render children()}
</div>

<style lang="scss">
	.container {
		inline-size: min(100% - 2 * var(--space-6), var(--content-width));
		margin-inline: auto;

		&.narrow {
			inline-size: min(100% - 2 * var(--space-6), var(--content-width-narrow));
		}
	}
</style>
