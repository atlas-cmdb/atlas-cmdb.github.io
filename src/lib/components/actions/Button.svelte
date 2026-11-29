<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '../icons/Icon.svelte';
	import type { IconName } from '../icons/icons';

	interface Props {
		/** Buttons on this site navigate, so they are links. */
		href: string;
		variant?: 'primary' | 'secondary' | 'ghost';
		/** Icon before the label. */
		icon?: IconName;
		/** Icon after the label, e.g. `arrow-right` for "go there". */
		iconEnd?: IconName;
		children: Snippet;
	}

	let { href, variant = 'primary', icon, iconEnd, children }: Props = $props();
</script>

<a {href} class={['button', variant]}>
	{#if icon}<Icon {icon} />{/if}
	<span>{@render children()}</span>
	{#if iconEnd}<Icon icon={iconEnd} class="end" />{/if}
</a>

<style lang="scss">
	@use 'mixins' as *;

	.button {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-6);
		border: 1px solid transparent;
		border-radius: var(--radius-pill);
		font-weight: 500;
		line-height: 1.2;
		text-decoration: none;
		white-space: nowrap;
		@include focus-ring;
		@include motion {
			transition:
				background-color 160ms var(--ease-out),
				border-color 160ms var(--ease-out),
				transform 160ms var(--ease-out);
		}

		&:active {
			transform: translateY(1px);
		}

		:global(.end) {
			@include motion {
				transition: translate 160ms var(--ease-out);
			}
		}
		&:hover :global(.end) {
			translate: 0.2em 0;
		}
	}

	.primary {
		background: var(--color-primary);
		color: var(--color-on-primary);

		&:hover {
			background: color-mix(in oklab, var(--color-primary) 88%, white);
		}
	}

	.secondary {
		background: var(--color-surface);
		border-color: var(--color-border);
		color: var(--color-text);

		&:hover {
			border-color: var(--color-primary);
		}
	}

	.ghost {
		color: var(--color-text);

		&:hover {
			background: var(--color-primary-soft);
		}
	}
</style>
