<script lang="ts">
	import Brand from '../branding/Brand.svelte';
	import Container from '../layout/Container.svelte';
	import { company, links } from '../../site';

	const groups = [
		{
			title: 'Atlas',
			items: [
				{ label: 'Documentation', href: '/docs/' },
				{ label: 'Extension registry', href: links.registry },
				{ label: 'Device library', href: links.deviceLibrary }
			]
		},
		{
			title: 'Open source',
			items: [
				{ label: 'Extension SDK', href: links.extensionSdk },
				{ label: 'Extensions', href: links.extensions },
				{ label: 'Agent', href: links.agent },
				{ label: 'Device templates', href: links.deviceTemplates }
			]
		}
	];
</script>

<footer>
	<Container>
		<div class="columns">
			<div class="about">
				<Brand href="/" size="1.5rem" />
				<p>One place for your assets, racks and services, and everything that depends on them.</p>
				<p class="maker">A solution by <a href={company.url}>{company.name}</a></p>
			</div>
			{#each groups as group (group.title)}
				<nav aria-label={group.title}>
					<h2>{group.title}</h2>
					<ul>
						{#each group.items as item (item.href)}
							<li><a href={item.href}>{item.label}</a></li>
						{/each}
					</ul>
				</nav>
			{/each}
		</div>
		<p class="copyright">© {new Date().getFullYear()} {company.name}</p>
	</Container>
</footer>

<style lang="scss">
	@use 'mixins' as *;

	footer {
		padding-block: var(--space-12) var(--space-8);
		border-block-start: 1px solid var(--color-border);
		color: var(--color-text-secondary);
		font-size: var(--font-size-small);
	}

	.columns {
		display: grid;
		gap: var(--space-8);

		@include min-width(md) {
			grid-template-columns: 2fr 1fr 1fr;
		}
	}

	.about {
		display: grid;
		justify-items: start;
		gap: var(--space-3);
		max-inline-size: 22rem;
	}

	h2 {
		margin-block-end: var(--space-3);
		color: var(--color-text);
		font-size: var(--font-size-small);
		letter-spacing: 0;
	}

	ul {
		display: grid;
		gap: var(--space-2);
		padding: 0;
		list-style: none;
	}

	a:not(:global(.brand)) {
		color: inherit;
		text-decoration: none;
		border-radius: var(--radius-sm);
		@include focus-ring;

		&:hover {
			color: var(--color-text);
		}
	}

	.maker a {
		color: var(--color-text);
		font-weight: 500;
		text-decoration: underline;
		text-decoration-color: color-mix(in oklab, var(--color-primary) 60%, transparent);
		text-underline-offset: 0.2em;
	}

	.copyright {
		margin-block-start: var(--space-12);
	}
</style>
