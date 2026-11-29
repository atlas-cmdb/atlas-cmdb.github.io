<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from '../icons/Icon.svelte';
	import { theme } from '../../theme.svelte';

	onMount(() => theme.init());

	const label = $derived(theme.current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
</script>

<button class="toggle" type="button" onclick={() => theme.toggle()} aria-label={label} title={label}>
	<!-- Both icons are rendered; CSS shows the one for the other theme, so the prerendered HTML is
	     right before hydration too. -->
	<span class="icon sun"><Icon icon="sun" size="1.1rem" /></span>
	<span class="icon moon"><Icon icon="moon-stars" size="1.05rem" /></span>
</button>

<style lang="scss">
	@use 'mixins' as *;

	.toggle {
		position: relative;
		display: inline-grid;
		place-items: center;
		inline-size: 2.5rem;
		block-size: 2.5rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		background: var(--color-surface);
		color: var(--color-text);
		cursor: pointer;
		@include focus-ring;
		@include motion {
			transition: border-color 160ms var(--ease-out);
		}

		&:hover {
			border-color: var(--color-primary);
		}
	}

	.icon {
		grid-area: 1 / 1;
		display: inline-flex;
		@include motion {
			transition:
				opacity 220ms var(--ease-out),
				rotate 320ms var(--ease-out),
				scale 220ms var(--ease-out);
		}
	}

	// Light theme shows the moon (go dark); dark theme shows the sun (go light).
	.sun {
		opacity: 0;
		rotate: -90deg;
		scale: 0.6;
	}

	.toggle {
		@include dark {
			.sun {
				opacity: 1;
				rotate: 0deg;
				scale: 1;
			}
			.moon {
				opacity: 0;
				rotate: 90deg;
				scale: 0.6;
			}
		}
	}
</style>
