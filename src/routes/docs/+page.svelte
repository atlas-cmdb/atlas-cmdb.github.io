<script lang="ts">
	import SearchButton from '#lib/components/docs/SearchButton.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Documentation · Atlas CMDB</title>
	<meta
		name="description"
		content="How Atlas works: build your inventory, see what depends on what, plan changes, connect your tools and run Atlas yourself."
	/>
	<link rel="canonical" href="https://atlas-cmdb.com/docs/" />
</svelte:head>

<header>
	<h1>How Atlas works</h1>
	<p>Search for an answer, or start with a topic below.</p>
	<SearchButton large label="What are you looking for?" />
</header>

<div class="groups">
	{#each data.groups as group (group.id)}
		<section>
			<h2><Icon icon={group.icon} /> {group.title}</h2>
			<p>{group.description}</p>
			<ul>
				{#each group.pages as page (page.slug)}
					<li><a href={page.href}>{page.title}</a></li>
				{/each}
			</ul>
		</section>
	{/each}
</div>

<style lang="scss">
	@use 'mixins' as *;

	header {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-4);
		max-inline-size: 40rem;
		margin-block-end: var(--space-12);

		p {
			color: var(--color-text-secondary);
			font-size: var(--font-size-lead);
		}
	}

	h1 {
		font-size: var(--font-size-h2);
	}

	.groups {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
		gap: var(--space-8) var(--space-12);
	}

	section {
		padding-block-start: var(--space-4);
		border-block-start: 1px solid var(--color-border);

		p {
			margin-block: var(--space-1) var(--space-3);
			color: var(--color-text-secondary);
			font-size: var(--font-size-small);
		}
	}

	h2 {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		font-size: var(--font-size-h3);

		:global(.icon) {
			color: var(--color-primary-strong);
		}
	}

	ul {
		padding: 0;
		list-style: none;
	}

	a {
		display: block;
		padding-block: var(--space-2);
		border-radius: var(--radius-sm);
		text-decoration: none;
		@include focus-ring;

		&:hover {
			text-decoration: underline;
		}
	}
</style>
