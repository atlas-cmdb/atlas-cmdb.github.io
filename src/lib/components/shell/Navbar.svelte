<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Brand from '../branding/Brand.svelte';
	import ThemeToggle from '../actions/ThemeToggle.svelte';
	import Icon from '../icons/Icon.svelte';
	import { links, type NavItem } from '../../site';

	interface Props {
		items: NavItem[];
	}

	let { items }: Props = $props();

	/** The menu on small screens; on wide screens the links are always shown. */
	let open = $state(false);
	let scrolled = $state(false);

	/** Links to a section of the home page are never current; the docs are, on all their pages. */
	const isCurrent = (item: NavItem) =>
		!item.href.includes('#') && page.url.pathname.startsWith(item.href);

	afterNavigate(() => (open = false));
</script>

<svelte:window
	onscroll={() => (scrolled = scrollY > 8)}
	onkeydown={(event) => {
		if (event.key === 'Escape') open = false;
	}}
/>

<header class={['navbar', { open, scrolled }]}>
	<div class="bar">
		<Brand href="/" size="1.75rem" />

		<nav id="main-navigation" aria-label="Main">
			<ul>
				{#each items as item (item.href)}
					<li>
						<a
							href={item.href}
							aria-current={isCurrent(item) ? 'true' : undefined}
							onclick={() => (open = false)}
						>
							{item.label}
							{#if item.external}<Icon icon="arrow-up-right" size="0.8em" />{/if}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="tools">
			<a class="github" href={links.github}>
				<Icon icon="github" size="1.2rem" label="Atlas on GitHub" />
			</a>
			<ThemeToggle />
			<button
				class="menu-button"
				type="button"
				aria-expanded={open}
				aria-controls="main-navigation"
				aria-label={open ? 'Close menu' : 'Open menu'}
				onclick={() => (open = !open)}
			>
				<Icon icon={open ? 'x-lg' : 'list'} size="1.25rem" />
			</button>
		</div>
	</div>
</header>

<style lang="scss">
	@use 'mixins' as *;

	.navbar {
		position: sticky;
		inset-block-start: 0;
		z-index: 10;
		border-block-end: 1px solid transparent;
		@include motion {
			transition:
				background-color 200ms var(--ease-out),
				border-color 200ms var(--ease-out);
		}

		// Transparent over the hero, frosted once the page scrolls or the menu is open.
		&.scrolled,
		&.open {
			border-block-end-color: color-mix(in oklab, var(--color-border) 80%, transparent);
			background: color-mix(in oklab, var(--color-page) 78%, transparent);
			backdrop-filter: saturate(1.6) blur(14px);
		}
	}

	.bar {
		display: flex;
		align-items: center;
		gap: var(--space-4);
		inline-size: min(100% - 2 * var(--space-6), var(--content-width));
		margin-inline: auto;
		padding-block: var(--space-3);
	}

	.tools {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		margin-inline-start: auto;
	}

	ul {
		display: flex;
		gap: var(--space-1);
		padding: 0;
		list-style: none;
	}

	nav a,
	.github {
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

	nav a[aria-current] {
		color: var(--color-primary-strong);
	}

	.github {
		padding: var(--space-2);
	}

	.menu-button {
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
	}

	// Phones and tablets: the links fold into a panel under the bar.
	@media (max-width: 991.98px) {
		nav {
			position: absolute;
			inset-inline: 0;
			inset-block-start: 100%;
			display: none;
			padding: var(--space-2) var(--space-6) var(--space-6);
			border-block-end: 1px solid var(--color-border);
			background: var(--color-page);
			box-shadow: var(--shadow-raised);
		}

		.open nav {
			display: block;
			@include motion {
				animation: drop-in 200ms var(--ease-out);
			}
		}

		ul {
			flex-direction: column;
		}

		nav a {
			justify-content: space-between;
			padding: var(--space-3) var(--space-4);
			font-size: var(--font-size-body);
		}

		.github {
			display: none;
		}
	}

	// Wide screens: links in the bar, no menu button.
	@include min-width(lg) {
		nav {
			margin-inline-start: auto;
		}

		.tools {
			margin-inline-start: 0;
		}

		.menu-button {
			display: none;
		}
	}

	@keyframes drop-in {
		from {
			opacity: 0;
			translate: 0 -0.5rem;
		}
	}
</style>
