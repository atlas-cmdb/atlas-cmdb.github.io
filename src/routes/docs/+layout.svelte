<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import DocsNav from '#lib/components/docs/DocsNav.svelte';
	import SearchButton from '#lib/components/docs/SearchButton.svelte';
	import SearchDialog from '#lib/components/docs/SearchDialog.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	const POPULAR = ['quick-start', 'importing', 'roles-and-access', 'installation'];

	const pages = $derived(data.groups.flatMap((group) => group.pages));
	const suggestions = $derived(pages.filter(({ slug }) => POPULAR.includes(slug)));
	const current = $derived(pages.find(({ href }) => href === page.url.pathname));

	let menuOpen = $state(false);
	afterNavigate(() => (menuOpen = false));
</script>

<SearchDialog {suggestions} />

<!-- Phones and tablets: the pages fold into a menu that stays within reach. A <details>, so it also
     opens without JavaScript. -->
<div class="toolbar">
	<details bind:open={menuOpen}>
		<summary>
			<Icon icon="list" size="1.25rem" />
			<span>{current?.title ?? 'All pages'}</span>
			<Icon icon="chevron-down" size="0.8rem" class="chevron" />
		</summary>
		<div class="menu"><DocsNav groups={data.groups} /></div>
	</details>
	<div class="toolbar-search"><SearchButton label="Search" /></div>
</div>

<div class="docs-layout">
	<aside class="sidebar">
		<SearchButton />
		<DocsNav groups={data.groups} />
	</aside>
	<div class="content">
		{@render children()}
	</div>
</div>

<style lang="scss">
	@use 'mixins' as *;

	$navbar-height: 4.05rem;

	// Three columns need more room than the other pages. The navbar and the footer follow, so their
	// edges line up with the docs.
	:global(:root:has(.docs-layout)) {
		--content-width: 84rem;
	}

	.docs-layout {
		inline-size: min(100% - 2 * var(--space-6), var(--content-width));
		margin-inline: auto;
		padding-block: var(--space-8) var(--space-section);

		@include min-width(lg) {
			display: grid;
			grid-template-columns: 16rem minmax(0, 1fr);
			gap: var(--space-12);
		}
	}

	.sidebar {
		display: none;

		@include min-width(lg) {
			position: sticky;
			inset-block-start: $navbar-height;
			display: grid;
			align-content: start;
			gap: var(--space-6);
			max-block-size: calc(100dvh - #{$navbar-height});
			margin-block-start: calc(-1 * var(--space-4));
			padding: var(--space-4) var(--space-1) var(--space-8);
			overflow-y: auto;
			overscroll-behavior: contain;
			scrollbar-width: thin;
		}
	}

	.toolbar {
		position: sticky;
		inset-block-start: $navbar-height;
		z-index: 5; // under the site menu, which opens over it
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
		padding: var(--space-2) var(--space-6);
		border-block: 1px solid var(--color-border);
		background: var(--color-page);

		@include min-width(lg) {
			display: none;
		}
	}

	.toolbar-search {
		flex: none;
	}

	details {
		min-inline-size: 0;
	}

	summary {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-block-size: 2.75rem;
		border-radius: var(--radius-md);
		font-weight: 500;
		list-style: none;
		cursor: pointer;
		@include focus-ring;

		&::-webkit-details-marker {
			display: none;
		}

		span {
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
	}

	details[open] summary :global(.chevron) {
		rotate: 180deg;
	}

	.menu {
		position: absolute;
		inset-inline: 0;
		inset-block-start: 100%;
		max-block-size: calc(100dvh - 8rem);
		padding: var(--space-4) var(--space-4) var(--space-8);
		overflow-y: auto;
		overscroll-behavior: contain;
		border-block-end: 1px solid var(--color-border);
		background: var(--color-page);
		box-shadow: var(--shadow-raised);

		// Tablets have the width to show the groups side by side.
		@include min-width(md) {
			:global(nav) {
				columns: 2;
			}
			:global(nav p) {
				break-after: avoid;
			}
			:global(nav ul) {
				break-inside: avoid;
			}
		}
	}
</style>
