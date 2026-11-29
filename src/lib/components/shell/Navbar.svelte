<script lang="ts">
	import Brand from '../branding/Brand.svelte';
	import Icon from '../icons/Icon.svelte';
	import { links, type NavItem } from '../../site';

	interface Props {
		items: NavItem[];
	}

	let { items }: Props = $props();
</script>

<header class="navbar">
	<nav aria-label="Main">
		<Brand href="/" size="1.75rem" />
		<ul>
			{#each items as item (item.href)}
				<li>
					<a href={item.href}>
						{item.label}
						{#if item.external}<Icon icon="arrow-up-right" size="0.8em" />{/if}
					</a>
				</li>
			{/each}
		</ul>
		<a class="github" href={links.github}>
			<Icon icon="github" size="1.25rem" label="Atlas on GitHub" />
		</a>
	</nav>
</header>

<style lang="scss">
	@use 'mixins' as *;

	.navbar {
		position: sticky;
		inset-block-start: 0;
		z-index: 10;
		border-block-end: 1px solid color-mix(in oklab, var(--color-border) 70%, transparent);
		background: color-mix(in oklab, var(--color-page) 75%, transparent);
		backdrop-filter: saturate(1.6) blur(12px);
	}

	nav {
		display: flex;
		align-items: center;
		gap: var(--space-6);
		inline-size: min(100% - 2 * var(--space-6), var(--content-width));
		margin-inline: auto;
		padding-block: var(--space-3);
	}

	ul {
		// On small screens the links scroll sideways instead of wrapping under the brand.
		display: flex;
		gap: var(--space-1);
		margin-inline-start: auto;
		padding: 0;
		overflow-x: auto;
		list-style: none;
		scrollbar-width: none;
	}

	a:not(:global(.brand)) {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		padding: var(--space-2) var(--space-3);
		border-radius: var(--radius-pill);
		color: var(--color-text-secondary);
		font-size: var(--font-size-small);
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
		@include focus-ring;

		&:hover {
			background: var(--color-primary-soft);
			color: var(--color-text);
		}
	}

	.github {
		flex: none;
	}
</style>
