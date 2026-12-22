<script lang="ts">
	import { page } from '$app/state';
	import type { DocGroup } from '../../docs/types';

	interface Props {
		groups: DocGroup[];
	}

	let { groups }: Props = $props();
</script>

<nav aria-label="Documentation">
	{#each groups as group (group.id)}
		<p>{group.title}</p>
		<ul>
			{#each group.pages as link (link.slug)}
				<li>
					<a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>
						{link.title}
					</a>
				</li>
			{/each}
		</ul>
	{/each}
</nav>

<style lang="scss">
	@use 'mixins' as *;

	p {
		padding: 0 var(--space-3) var(--space-1);
		font-size: var(--font-size-small);
		font-weight: 600;
	}

	ul {
		margin-block-end: var(--space-6);
		padding: 0;
		list-style: none;
	}

	a {
		display: block;
		padding: var(--space-3);
		border-radius: var(--radius-md);
		color: var(--color-text-secondary);
		font-size: var(--font-size-small);
		text-decoration: none;
		@include focus-ring;

		&:focus-visible {
			outline-offset: -2px;
		}

		&:hover {
			background: var(--color-primary-soft);
			color: var(--color-text);
		}

		&[aria-current] {
			background: var(--color-primary-soft);
			color: var(--color-primary-strong);
			font-weight: 600;
		}

		// Tighter with a mouse; the menu on a touch screen keeps finger-sized rows.
		@include min-width(lg) {
			padding-block: 0.4rem;
		}
	}
</style>
