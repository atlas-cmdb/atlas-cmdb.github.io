<script lang="ts">
	import Button from '#lib/components/actions/Button.svelte';
	import Card from '#lib/components/display/Card.svelte';
	import CardGrid from '#lib/components/display/CardGrid.svelte';
	import Hero from '#lib/components/layout/Hero.svelte';
	import Section from '#lib/components/layout/Section.svelte';
	import type { IconName } from '#lib/components/icons/icons.ts';
	import { links } from '#lib/site.ts';

	interface Item {
		icon: IconName;
		title: string;
		description: string;
		href?: string;
	}

	const features: Item[] = [
		{
			icon: 'boxes',
			title: 'Assets and relations',
			description:
				'Hardware, software and services as assets in your own categories, linked so you can follow what depends on what.'
		},
		{
			icon: 'hdd-rack',
			title: 'Data centres',
			description:
				'Racks and the devices in them, picked from an open library of thousands of device templates with front and rear images.'
		},
		{
			icon: 'puzzle',
			title: 'Extensions',
			description:
				'Integrations such as Zammad, Redfish and network scanning, installed per organisation from a signed registry.'
		},
		{
			icon: 'broadcast',
			title: 'Agent in your network',
			description:
				'A small agent runs scans and BMC requests where the devices are. It only connects outwards, under a policy you control.'
		},
		{
			icon: 'code-slash',
			title: 'REST API and MCP',
			description:
				'An OpenAPI-documented REST API with scoped credentials, and an MCP server per organisation for AI assistants.'
		},
		{
			icon: 'shield-check',
			title: 'Least privilege',
			description:
				'Extensions get no database access: every call goes through Atlas, limited to what both the extension and the user may do.'
		}
	];

	const resources: (Item & { href: string; meta: string })[] = [
		{
			icon: 'box-seam',
			title: 'Extension registry',
			description: 'The signed index of official extensions that Atlas installs from.',
			href: links.registry,
			meta: 'registry.atlas-cmdb.com'
		},
		{
			icon: 'diagram-3',
			title: 'Device library',
			description: 'Open hardware templates for racks, devices and modules, with images.',
			href: links.deviceLibrary,
			meta: '/device-templates'
		},
		{
			icon: 'code-slash',
			title: 'Extension SDK',
			description: 'Build, sign and test your own Atlas extensions in TypeScript.',
			href: links.extensionSdk,
			meta: 'atlas-cmdb/extension-sdk'
		},
		{
			icon: 'broadcast',
			title: 'Atlas agent',
			description: 'The Go agent that runs jobs in your network on behalf of extensions.',
			href: links.agent,
			meta: 'atlas-cmdb/agent'
		}
	];

</script>

<svelte:head>
	<title>Atlas CMDB</title>
	<meta
		name="description"
		content="Atlas is a configuration management database for assets, data centres and the services that run on them, extended with installable extensions."
	/>
</svelte:head>

<Hero
	eyebrow="Configuration management database"
	title="Know what you run, where it runs."
	lead="Atlas keeps your assets, racks and services in one place, and grows with extensions you install from a signed registry."
>
	{#snippet actions()}
		<Button href={links.registry} iconEnd="arrow-right">Browse extensions</Button>
		<Button href={links.deviceLibrary} variant="secondary" icon="hdd-rack">Device library</Button>
	{/snippet}
</Hero>

<Section
	id="features"
	eyebrow="Features"
	title="One inventory, extended where you need it"
	description="The core keeps the data; integrations arrive as extensions that run in their own containers."
>
	<CardGrid>
		{#each features as feature (feature.title)}
			<Card {...feature} />
		{/each}
	</CardGrid>
</Section>

<Section
	id="resources"
	eyebrow="Resources"
	title="Open resources"
	description="The registry, the device library and the tools to build extensions are public."
	tinted
>
	<CardGrid minCardWidth="14rem">
		{#each resources as resource (resource.title)}
			<Card {...resource} />
		{/each}
	</CardGrid>
</Section>
