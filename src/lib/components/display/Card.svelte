<script lang="ts">
	import Icon from '../icons/Icon.svelte';
	import type { IconName } from '../icons/icons';

	interface Props {
		title: string;
		description: string;
		icon?: IconName;
		/** Makes the whole card a link. */
		href?: string;
		/** Small text under the description, e.g. the link's host. */
		meta?: string;
	}

	let { title, description, icon, href, meta }: Props = $props();

	const external = $derived(href?.startsWith('http') ?? false);
</script>

<!-- Rendered inside CardGrid, which makes each item an <li>. -->
<li>
	<article class={['card', href && 'linked']}>
		{#if icon}
			<span class="badge"><Icon {icon} size="1.25rem" /></span>
		{/if}
		<h3>
			{#if href}
				<!-- The link covers the card (::after), so the card is one click target. -->
				<a {href}>{title}</a>
			{:else}
				{title}
			{/if}
		</h3>
		<p class="description">{description}</p>
		{#if meta || href}
			<p class="meta">
				{#if meta}<span>{meta}</span>{/if}
				{#if href}<Icon icon={external ? 'arrow-up-right' : 'arrow-right'} class="go" />{/if}
			</p>
		{/if}
	</article>
</li>

<style lang="scss">
	@use 'mixins' as *;

	.card {
		@include surface;
		position: relative;
		display: grid;
		grid-template-rows: auto auto 1fr auto;
		align-content: start;
		gap: var(--space-3);
		padding: var(--space-6);

		// Side by side once the card itself is wide enough, whatever the viewport.
		@container (min-width: 30rem) {
			grid-template-columns: auto 1fr;
			grid-template-rows: auto 1fr auto;
			column-gap: var(--space-4);

			.badge {
				grid-row: 1 / -1;
			}
		}
	}

	.linked {
		@include motion {
			transition:
				border-color 180ms var(--ease-out),
				box-shadow 180ms var(--ease-out),
				translate 180ms var(--ease-out);
		}

		&:hover,
		&:focus-within {
			border-color: color-mix(in oklab, var(--color-primary) 55%, var(--color-border));
			box-shadow: var(--shadow-raised);
			translate: 0 -2px;
		}

		&:focus-within {
			outline: 2px solid var(--color-primary);
			outline-offset: 3px;
		}
	}

	.badge {
		display: inline-grid;
		place-items: center;
		inline-size: 2.5rem;
		block-size: 2.5rem;
		border-radius: var(--radius-md);
		background: var(--color-primary-soft);
		color: var(--color-primary-strong);
	}

	h3 a {
		color: inherit;
		text-decoration: none;

		&::after {
			content: '';
			position: absolute;
			inset: 0;
			border-radius: inherit;
		}

		&:focus-visible {
			outline: none; // the card shows the focus ring
		}
	}

	.description {
		color: var(--color-text-secondary);
	}

	.meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		color: var(--color-text-secondary);
		font-family: var(--font-family-code);
		font-size: var(--font-size-small);

		span {
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		:global(.go) {
			margin-inline-start: auto;
			color: var(--color-primary-strong);
		}
	}
</style>
