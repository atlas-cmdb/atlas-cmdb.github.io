<script lang="ts">
	import Button from '#lib/components/actions/Button.svelte';
	import Card from '#lib/components/display/Card.svelte';
	import CardGrid from '#lib/components/display/CardGrid.svelte';
	import Screenshot from '#lib/components/display/Screenshot.svelte';
	import Stats from '#lib/components/display/Stats.svelte';
	import Steps from '#lib/components/display/Steps.svelte';
	import CallToAction from '#lib/components/layout/CallToAction.svelte';
	import Hero from '#lib/components/layout/Hero.svelte';
	import Section from '#lib/components/layout/Section.svelte';
	import Spotlight from '#lib/components/layout/Spotlight.svelte';
	import type { IconName } from '#lib/components/icons/icons.ts';
	import { links } from '#lib/site.ts';

	interface Item {
		icon: IconName;
		title: string;
		description: string;
	}

	const stats = [
		{ value: '6,000+', label: 'device templates in the open library' },
		{ value: '4', label: 'official extensions, more on the way' },
		{ value: '0', label: 'inbound ports needed for the agent' },
		{ value: '2', label: 'signatures on every extension' }
	];

	const features: Item[] = [
		{
			icon: 'layers',
			title: 'Your own data model',
			description:
				'Categories with the fields you need, from serial numbers to contract dates, nested as deep as your organisation.'
		},
		{
			icon: 'cloud-arrow-down',
			title: 'Import in minutes',
			description:
				'Bring in assets, racks and devices from a spreadsheet. Atlas matches devices to the library and fills in the details.'
		},
		{
			icon: 'boxes',
			title: 'Organisations and roles',
			description:
				'Run several organisations side by side, each with its own members, roles and extensions.'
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
				'Extensions never touch the database: every call goes through Atlas, limited to what both the extension and the user may do.'
		},
		{
			icon: 'broadcast',
			title: 'Reaches your network',
			description:
				'A small agent runs scans and BMC requests next to your devices, under a local policy you control.'
		}
	];

	const steps: Item[] = [
		{
			icon: 'box-seam',
			title: 'Install from the registry',
			description:
				'Pick an extension in the store. Its package is signed by the publisher and listed in a signed index; an admin approves what it may access.'
		},
		{
			icon: 'layers',
			title: 'It runs on its own',
			description:
				'Each extension runs in its own container, on Docker or Kubernetes, and only reaches the hosts its settings allow.'
		},
		{
			icon: 'broadcast',
			title: 'The agent does the legwork',
			description:
				'Jobs that need your network go to the Atlas agent there. It only connects outwards, and its local policy has the final say.'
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
	<title>Atlas CMDB: know what you run, where it runs</title>
	<meta
		name="description"
		content="Atlas, available soon, is a configuration management database for assets, data centres and the services that run on them, extended with installable extensions."
	/>
</svelte:head>

<Hero
	status="Available soon"
	eyebrow="Configuration management database"
	title="Know what you run, where it runs."
	lead="Atlas keeps your assets, racks and services in one place, shows how they depend on each other, and grows with extensions you install from a signed registry."
>
	{#snippet actions()}
		<Button href="#assets" iconEnd="arrow-right">See how it works</Button>
		<Button href={links.registry} variant="secondary" icon="box-seam">Browse extensions</Button>
	{/snippet}
	{#snippet media()}
		<Screenshot
			name="overview"
			alt="The Atlas dashboard of an organisation, with its categories and assets."
			url="atlas.example.com/dashboard"
			eager
		/>
	{/snippet}
	{#snippet footer()}
		<Stats items={stats} />
	{/snippet}
</Hero>

<Spotlight
	id="assets"
	eyebrow="Assets"
	title="Every asset, and everything it depends on"
	description="Servers, switches, applications and contracts live side by side, linked so you can see what is affected when something goes down."
	points={[
		'Relations between assets: depends on, part of, contains',
		'Notes and an event log on every asset',
		'Custom fields per category, and scheduled work in the calendar'
	]}
>
	{#snippet media()}
		<Screenshot
			name="assets"
			alt="The servers category in Atlas, with the state of every server."
			url="atlas.example.com/assets"
		/>
	{/snippet}
</Spotlight>

<Spotlight
	id="datacenter"
	eyebrow="Data centres"
	title="Your racks, unit by unit"
	description="Plan rooms and racks with real devices: pick them from an open library of more than 6,000 templates, complete with front and rear photos."
	points={[
		'Rack elevations and a 3D view of the room',
		'Height, depth, ports and power filled in from the template',
		'Power planning per rack and PDU'
	]}
	reverse
>
	{#snippet media()}
		<Screenshot
			name="datacenter"
			alt="Rack elevations in Atlas, with the front photo of every device."
			url="atlas.example.com/datacenters"
		/>
	{/snippet}
</Spotlight>

<Spotlight
	id="extensions"
	eyebrow="Extensions"
	title="Add what you need from the store"
	description="Connect Zammad tickets, read BMCs over Redfish, scan your network or manage IP addresses. Each integration is an extension you switch on per organisation."
	points={[
		'Signed by its publisher and by the registry',
		'Patch and minor updates install themselves, with one-step rollback',
		'Build your own with the open-source SDK'
	]}
>
	{#snippet media()}
		<Screenshot
			name="extensions"
			alt="The extension store in Atlas, listing the official extensions."
			url="atlas.example.com/settings/extensions"
		/>
	{/snippet}
</Spotlight>

<Section
	id="features"
	eyebrow="Features"
	title="Built for the people who run the infrastructure"
	description="Everything a team needs to keep its inventory right, without a consultant to set it up."
>
	<CardGrid>
		{#each features as feature (feature.title)}
			<Card {...feature} />
		{/each}
	</CardGrid>
</Section>

<Section
	id="how-it-works"
	eyebrow="How extensions work"
	title="Safe to install, by design"
	description="Third-party code never runs inside Atlas, and never sees more than it was granted."
	tinted
>
	<Steps items={steps} />
</Section>

<Section
	id="resources"
	eyebrow="Resources"
	title="Open where it matters"
	description="The registry, the device library and the tools to build extensions are public."
>
	<CardGrid minCardWidth="14rem">
		{#each resources as resource (resource.title)}
			<Card {...resource} />
		{/each}
	</CardGrid>
</Section>

<CallToAction
	title="Atlas is available soon"
	description="We are putting the finishing touches on Atlas itself. The registry, the device library, the SDK and the agent are public today, so you can start building extensions now."
>
	{#snippet actions()}
		<Button href={links.registry} iconEnd="arrow-right">Explore the registry</Button>
		<Button href={links.extensionSdk} variant="secondary" icon="github">Extension SDK</Button>
	{/snippet}
</CallToAction>
