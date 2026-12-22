<script lang="ts">
	import Icon from '#lib/components/icons/Icon.svelte';
	import { links } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const doc = $derived(data.doc);

	/** The heading being read, marked in "On this page". */
	let reading = $state('');

	/** Marks the last heading that scrolled past the top, and makes the Copy buttons work. */
	function article(node: HTMLElement) {
		const headings = [...node.querySelectorAll<HTMLElement>('h2[id], h3[id]')];
		const mark = () => {
			const passed = headings.filter((heading) => heading.getBoundingClientRect().top < 160);
			const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
			reading = (atEnd ? headings : passed).at(-1)?.id ?? '';
		};
		const copy = async (event: MouseEvent) => {
			const button = (event.target as Element).closest<HTMLButtonElement>('[data-copy]');
			if (!button) return;
			try {
				await navigator.clipboard.writeText(
					button.parentElement!.querySelector('code')!.textContent!.trimEnd()
				);
				button.textContent = 'Copied';
			} catch {
				button.textContent = 'Not copied';
			}
			setTimeout(() => (button.textContent = 'Copy'), 2000);
		};
		mark();
		addEventListener('scroll', mark, { passive: true });
		node.addEventListener('click', copy);
		return () => {
			removeEventListener('scroll', mark);
			node.removeEventListener('click', copy);
		};
	}
</script>

<svelte:head>
	<title>{doc.title} · Atlas docs</title>
	<meta name="description" content={doc.description} />
	<link rel="canonical" href="https://atlas-cmdb.com{doc.href}" />
</svelte:head>

{#snippet contents()}
	<ul>
		{#each doc.headings as heading (heading.id)}
			<li class={{ sub: heading.depth === 3 }}>
				<a href="#{heading.id}" aria-current={reading === heading.id ? 'true' : undefined}>
					{heading.text}
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<div class="page">
	<div class="main">
		<header>
			<p class="group">{doc.group}</p>
			<h1>{doc.title}</h1>
			<p class="lead">{doc.description}</p>
		</header>

		{#if doc.headings.length > 1}
			<details class="contents-inline">
				<summary>On this page <Icon icon="chevron-down" size="0.8rem" /></summary>
				{@render contents()}
			</details>
		{/if}

		{#key doc.slug}
			<!-- Trusted markup: our own Markdown, rendered at build time (src/lib/server/docs.ts). -->
			<article class="prose" {@attach article}>{@html doc.html}</article>
		{/key}

		<footer>
			<nav aria-label="Previous and next page">
				{#if doc.previous}
					<a href={doc.previous.href} rel="prev">
						<span><Icon icon="arrow-left" /> Previous</span>
						{doc.previous.title}
					</a>
				{/if}
				{#if doc.next}
					<a class="next" href={doc.next.href} rel="next">
						<span>Next <Icon icon="arrow-right" /></span>
						{doc.next.title}
					</a>
				{/if}
			</nav>
			<p>
				Something wrong or missing?
				<a href="{links.website}/edit/main/src/content/docs/{doc.slug}.md">Edit this page on GitHub</a>
			</p>
		</footer>
	</div>

	{#if doc.headings.length > 1}
		<aside aria-label="On this page">
			<p>On this page</p>
			{@render contents()}
		</aside>
	{/if}
</div>

<style lang="scss">
	@use 'mixins' as *;

	.page {
		@include min-width(xl) {
			display: grid;
			grid-template-columns: minmax(0, 1fr) 13rem;
			gap: var(--space-12);
		}
	}

	.main {
		min-inline-size: 0;
		max-inline-size: 46rem;
	}

	header {
		display: grid;
		gap: var(--space-2);
		margin-block-end: var(--space-8);
	}

	h1 {
		font-size: var(--font-size-h2);
	}

	.group {
		color: var(--color-primary-strong);
		font-size: var(--font-size-small);
		font-weight: 500;
	}

	.lead {
		color: var(--color-text-secondary);
		font-size: var(--font-size-lead);
	}

	// On this page: a foldable list above the text, beside it when there is room.
	.contents-inline {
		margin-block-end: var(--space-8);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);

		summary {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: var(--space-3) var(--space-4);
			border-radius: inherit;
			font-weight: 500;
			list-style: none;
			cursor: pointer;
			@include focus-ring;

			&::-webkit-details-marker {
				display: none;
			}
		}

		ul {
			padding: 0 var(--space-4) var(--space-3);
		}

		a {
			padding-block: var(--space-2);
		}

		@include min-width(xl) {
			display: none;
		}
	}

	aside {
		display: none;

		@include min-width(xl) {
			position: sticky;
			inset-block-start: 6rem;
			display: block;
			align-self: start;
			max-block-size: calc(100dvh - 7rem);
			overflow-y: auto;
			scrollbar-width: thin;
		}

		p {
			margin-block-end: var(--space-2);
			font-size: var(--font-size-small);
			font-weight: 600;
		}
	}

	.contents-inline,
	aside {
		ul {
			list-style: none;
		}

		.sub {
			padding-inline-start: var(--space-4);
		}

		a {
			display: block;
			color: var(--color-text-secondary);
			font-size: var(--font-size-small);
			text-decoration: none;
			border-radius: var(--radius-sm);
			@include focus-ring;

			&:focus-visible {
				outline-offset: -2px;
			}

			&:hover {
				color: var(--color-text);
			}
		}
	}

	aside ul {
		padding: 0;
	}

	aside a {
		padding-block: var(--space-1);

		&[aria-current] {
			color: var(--color-primary-strong);
			font-weight: 500;
		}
	}

	footer {
		margin-block-start: var(--space-12);
		padding-block-start: var(--space-6);
		border-block-start: 1px solid var(--color-border);

		nav {
			display: grid;
			gap: var(--space-4);
			margin-block-end: var(--space-6);

			@include min-width(sm) {
				grid-template-columns: 1fr 1fr;
			}
		}

		nav a {
			@include surface;
			display: grid;
			gap: var(--space-1);
			padding: var(--space-4);
			border-radius: var(--radius-md);
			color: var(--color-text);
			font-weight: 500;
			text-decoration: none;
			@include focus-ring;

			&:hover {
				border-color: var(--color-primary);
			}
		}

		.next {
			text-align: end;

			@include min-width(sm) {
				grid-column: 2;
			}
		}

		span {
			display: inline-flex;
			align-items: center;
			gap: var(--space-2);
			color: var(--color-text-secondary);
			font-size: var(--font-size-small);
			font-weight: 400;
		}

		.next span {
			justify-content: end;
		}

		p {
			color: var(--color-text-secondary);
			font-size: var(--font-size-small);
		}
	}

	// The screenshot that fits the theme. The `dark` mixin needs a scoped element, which these aren't.
	@mixin dark-screenshot {
		.prose .screenshot a.light {
			display: none;
		}

		.prose .screenshot a.dark {
			display: block;
		}
	}

	:global(:root[data-theme='dark']) {
		:global {
			@include dark-screenshot;
		}
	}

	@media (prefers-color-scheme: dark) {
		:global(:root:not([data-theme])) {
			:global {
				@include dark-screenshot;
			}
		}
	}

	// The rendered Markdown.
	.prose :global {
		overflow-wrap: break-word;

		> * + * {
			margin-block-start: var(--space-4);
		}

		h2,
		h3 {
			// Clear of the navbar and, below lg, the docs toolbar under it.
			scroll-margin-block-start: 4rem;

			@include min-width(lg) {
				scroll-margin-block-start: 1rem;
			}
		}

		h2 {
			margin-block-start: var(--space-12);
			font-size: 1.5rem;
		}

		h3 {
			margin-block-start: var(--space-8);
		}

		.anchor {
			color: inherit;
			text-decoration: none;

			&:hover::after {
				content: ' #';
				color: var(--color-primary-strong);
			}
		}

		ul,
		ol {
			padding-inline-start: 1.4rem;
		}

		li + li,
		li > ul,
		li > ol {
			margin-block-start: var(--space-2);
		}

		li::marker {
			color: var(--color-primary-strong);
		}

		strong {
			font-weight: 600;
		}

		:not(pre) > code {
			padding: 0.1em 0.35em;
			border-radius: var(--radius-sm);
			background: color-mix(in oklab, var(--color-text-secondary) 13%, transparent);
			overflow-wrap: anywhere;
		}

		// The button has its own column, so it never covers a long line.
		.code {
			@include surface;
			display: grid;
			grid-template-columns: minmax(0, 1fr) auto;
			align-items: start;
			border-radius: var(--radius-md);
		}

		pre {
			padding: var(--space-4);
			overflow-x: auto;
			border-radius: inherit;
			font-size: var(--font-size-small);
			@include focus-ring;
		}

		.copy {
			margin: var(--space-2);
			padding: var(--space-1) var(--space-3);
			border: 1px solid var(--color-border);
			border-radius: var(--radius-pill);
			background: var(--color-surface);
			color: var(--color-text-secondary);
			font-size: 0.75rem;
			cursor: pointer;
			@include focus-ring;

			&:hover {
				border-color: var(--color-primary);
				color: var(--color-text);
			}
		}

		.screenshot {
			margin-block: var(--space-6);

			a {
				display: block;
				inline-size: fit-content;
				border-radius: var(--radius-md);
				cursor: zoom-in;
				@include focus-ring;
			}

			// The dark theme swaps these two, above.
			a.dark {
				display: none;
			}

			img {
				display: block;
				max-inline-size: 100%;
				block-size: auto;
				border: 1px solid var(--color-border);
				border-radius: var(--radius-md);
			}

			figcaption {
				margin-block-start: var(--space-2);
				color: var(--color-text-secondary);
				font-size: var(--font-size-small);
			}
		}

		.table {
			overflow-x: auto;
			border: 1px solid var(--color-border);
			border-radius: var(--radius-md);
			background: var(--color-surface);
			@include focus-ring;
		}

		table {
			inline-size: 100%;
			border-collapse: collapse;
			font-size: var(--font-size-small);
		}

		th,
		td {
			min-inline-size: 7rem;
			padding: var(--space-3) var(--space-4);
			text-align: start;
			vertical-align: top;

			:not(pre) > code {
				overflow-wrap: normal;
			}
		}

		th {
			font-weight: 600;
		}

		tbody tr {
			border-block-start: 1px solid var(--color-border);
		}

		.callout {
			padding: var(--space-4);
			border: 1px solid color-mix(in oklab, var(--callout) 40%, var(--color-border));
			border-radius: var(--radius-md);
			background: color-mix(in oklab, var(--callout) 9%, var(--color-surface));
			--callout: var(--color-primary);

			.kind {
				margin-block-end: var(--space-1);
				font-weight: 600;
			}
		}

		.warning {
			--callout: #e0952b;
		}
	}
</style>
