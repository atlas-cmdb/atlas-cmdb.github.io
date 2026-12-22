<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Button from '#lib/components/actions/Button.svelte';
	import Card from '#lib/components/display/Card.svelte';
	import CardGrid from '#lib/components/display/CardGrid.svelte';
	import Screenshot from '#lib/components/display/Screenshot.svelte';
	import Stats from '#lib/components/display/Stats.svelte';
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
		{ value: '1', label: 'place for your assets, racks and services' },
		{ value: '6,000+', label: 'devices ready to place, with real sizes and photos' },
		{ value: '4', label: 'ready-made integrations, switched on in a click' },
		{ value: '0', label: 'firewall ports to open in your network' }
	];

	// What teams struggle with today (the title), and how Atlas takes it away (the description).
	const problems: Item[] = [
		{
			icon: 'file-earmark-spreadsheet',
			title: '"Is this spreadsheet still up to date?"',
			description:
				'Atlas replaces the spreadsheets, wiki pages and diagrams with one inventory that the whole team keeps current.'
		},
		{
			icon: 'lightning-charge',
			title: '"What goes down if we restart this?"',
			description:
				'Every asset shows what depends on it and what it is part of, so you see the impact before you make the change.'
		},
		{
			icon: 'rulers',
			title: '"Does this server even fit in that rack?"',
			description:
				'Plan rooms and racks with real devices: their height, depth and power are filled in for you.'
		},
		{
			icon: 'clock-history',
			title: '"Who changed this, and when?"',
			description:
				'Notes and an event log on every asset keep the history in one place, ready for the next audit.'
		},
		{
			icon: 'plug',
			title: '"The answer is in another tool."',
			description:
				'Tickets, hardware health and network scans come to the asset they are about, instead of living in separate systems.'
		},
		{
			icon: 'people',
			title: '"Only one colleague knows how this works."',
			description:
				'Knowledge lives in Atlas, not in one person\'s head, so the team keeps going when someone is away.'
		}
	];

	const audiences: Item[] = [
		{
			icon: 'server',
			title: 'IT operations',
			description:
				'Look up any server, switch or application in seconds, together with everything that depends on it.'
		},
		{
			icon: 'building',
			title: 'Data centre teams',
			description:
				'Know your free space and power per room and rack, and plan every install before you walk the floor.'
		},
		{
			icon: 'headset',
			title: 'Service desks',
			description:
				'See the tickets for an asset next to its details and history, so issues are solved the first time.'
		},
		{
			icon: 'clipboard-check',
			title: 'IT management',
			description:
				'An inventory you can trust for audits, budgets and contract renewals, with every organisation side by side.'
		}
	];

	const capabilities: Item[] = [
		{
			icon: 'cloud-arrow-down',
			title: 'Up and running in minutes',
			description:
				'Import what you have from a spreadsheet. Atlas matches your devices to its library and fills in the details.'
		},
		{
			icon: 'layers',
			title: 'Shaped to your organisation',
			description:
				'Categories with the fields you need, from serial numbers to contract end dates, without a consultant.'
		},
		{
			icon: 'calendar-check',
			title: 'Maintenance in the calendar',
			description:
				'Plan work on your assets in a shared calendar, so everyone knows what is happening and when.'
		},
		{
			icon: 'boxes',
			title: 'Several organisations, one Atlas',
			description:
				'Run departments or customers side by side, each with its own members, roles and integrations.'
		},
		{
			icon: 'robot',
			title: 'Ready for AI assistants',
			description:
				'Ask your AI assistant about your infrastructure: every organisation gets its own MCP server.'
		},
		{
			icon: 'code-slash',
			title: 'Open to your own tools',
			description:
				'A documented REST API with scoped access keys connects Atlas to your scripts and systems.'
		}
	];

	const trust: Item[] = [
		{
			icon: 'shield-check',
			title: 'Integrations get only what they need',
			description:
				'An administrator approves what each integration may see and do. It never touches your database directly.'
		},
		{
			icon: 'lock',
			title: 'Nothing opens your firewall',
			description:
				'A small agent works inside your network and only connects outwards. Your local policy has the final say.'
		},
		{
			icon: 'person-workspace',
			title: 'The right access for everyone',
			description:
				'Roles per organisation decide who can view, edit or manage, from the service desk to the auditor.'
		},
		{
			icon: 'box-seam',
			title: 'Verified updates, easy rollback',
			description:
				'Every integration is signed before it is installed. Updates arrive on their own and roll back in one step.'
		}
	];
</script>

<Seo
	title="Atlas CMDB: know what you run, where it runs"
	heading="Know what you run, where it runs"
	description="Atlas, available soon, brings your assets, racks and services together in one place, shows what depends on what, and connects the tools your team already uses."
	path="/"
/>

<Hero
	status="Available soon"
	eyebrow="For IT and data centre teams"
	title="Know what you run, where it runs."
	lead="Atlas brings your assets, racks and services together in one place and shows how they depend on each other, so your team plans changes with confidence instead of guesswork."
>
	{#snippet actions()}
		<Button href="#problems" iconEnd="arrow-right">See what Atlas solves</Button>
		<Button href="#audiences" variant="secondary" icon="people">Who it is for</Button>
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

<Section
	id="problems"
	eyebrow="Sound familiar?"
	title="The questions Atlas answers"
	description="Every infrastructure team knows them. With Atlas, the answer is one search away."
>
	<CardGrid>
		{#each problems as problem (problem.title)}
			<Card {...problem} />
		{/each}
	</CardGrid>
</Section>

<Spotlight
	id="assets"
	eyebrow="One source of truth"
	title="Everything you run, and everything it depends on"
	description="Servers, switches, applications and contracts live side by side and are linked to each other. When something goes down, you see straight away what is affected."
	points={[
		'Bring your existing spreadsheets in within minutes',
		'Relations between assets: depends on, part of, contains',
		'Notes and an event log on every asset'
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
	title="Plan racks without walking the floor"
	description="See every room and rack unit by unit, with the real devices in them. Choose hardware from a library of more than 6,000 models and know it fits before it arrives."
	points={[
		'Rack elevations and a 3D view of the room',
		'Height, depth, ports and power filled in for you',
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
	id="integrations"
	eyebrow="Integrations"
	title="Works with the tools you already use"
	description="Link Zammad tickets to your assets, read hardware health from your servers, discover what is on your network and keep track of your IP addresses. Switch on what you need, per organisation."
	points={[
		'Ready-made integrations, switched on in a click',
		'Updates install themselves, with one-step rollback',
		'Reaches your network without opening a single port'
	]}
>
	{#snippet media()}
		<Screenshot
			name="extensions"
			alt="The integrations store in Atlas, listing the available integrations."
			url="atlas.example.com/settings/extensions"
		/>
	{/snippet}
</Spotlight>

<Section
	id="audiences"
	eyebrow="Who it is for"
	title="One inventory, every team"
	description="Operations, facilities, the service desk and management finally work from the same information."
	tinted
>
	<CardGrid minCardWidth="14rem">
		{#each audiences as audience (audience.title)}
			<Card {...audience} />
		{/each}
	</CardGrid>
</Section>

<Section
	id="features"
	eyebrow="Everything included"
	title="Built for the people who run the infrastructure"
	description="Simple to start with, and it grows with your organisation."
>
	<CardGrid>
		{#each capabilities as capability (capability.title)}
			<Card {...capability} />
		{/each}
	</CardGrid>
</Section>

<Section
	id="security"
	eyebrow="Security"
	title="Safe for your network, by design"
	description="Your infrastructure data is sensitive. Atlas treats it that way."
>
	<CardGrid minCardWidth="14rem">
		{#each trust as item (item.title)}
			<Card {...item} />
		{/each}
	</CardGrid>
</Section>

<CallToAction
	title="Atlas is available soon"
	description="We are putting the finishing touches on Atlas. Follow us on GitHub to hear first when it is ready."
>
	{#snippet actions()}
		<Button href={links.github} icon="github">Follow Atlas on GitHub</Button>
		<Button href="#problems" variant="secondary" iconEnd="arrow-right">What Atlas solves</Button>
	{/snippet}
</CallToAction>
