// The order of the docs: the groups of the sidebar and the pages in them. A page is the file
// src/content/docs/<slug>.md, served at /docs/<slug>/. The build fails when a file is missing here
// or a slug has no file.
import type { DocGroup } from './types.ts';

type Structure = Omit<DocGroup, 'pages'> & { pages: string[] };

export const structure: Structure[] = [
	{
		id: 'start',
		title: 'Getting started',
		description: 'What Atlas is, and your first inventory.',
		icon: 'lightning-charge',
		pages: ['introduction', 'quick-start', 'finding-your-way']
	},
	{
		id: 'inventory',
		title: 'Inventory',
		description: 'Categories, assets and how they relate.',
		icon: 'layers',
		pages: ['categories', 'assets', 'relations-and-impact', 'importing', 'bulk-edit-and-duplicates', 'views-and-exports']
	},
	{
		id: 'operations',
		title: 'Daily operations',
		description: 'Services, planned work, changes and data quality.',
		icon: 'calendar-check',
		pages: ['services', 'calendar', 'changes', 'data-quality', 'notifications']
	},
	{
		id: 'organisation',
		title: 'Managing an organisation',
		description: 'Members, teams, access and sensitive data.',
		icon: 'people',
		pages: ['roles-and-access', 'teams', 'moving-organisations']
	},
	{
		id: 'integrations',
		title: 'Integrations',
		description: 'Extensions, agents, the API and AI assistants.',
		icon: 'plug',
		pages: ['extensions', 'agents', 'rest-api', 'webhooks', 'ai-assistants']
	},
	{
		id: 'hosting',
		title: 'Installing and running',
		description: 'Deploy Atlas and keep it healthy.',
		icon: 'server',
		pages: ['installation', 'kubernetes', 'configuration', 'instance-administration']
	},
	{
		id: 'help',
		title: 'Help',
		description: 'Quick answers and the words Atlas uses.',
		icon: 'headset',
		pages: ['troubleshooting', 'glossary']
	}
];
