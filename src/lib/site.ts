// URLs and navigation of the site, defined once for the navbar, the pages and the footer.

/** Where the site lives, for addresses that must be complete: canonical links and link previews. */
export const origin = 'https://atlas-cmdb.com';

/** The company behind Atlas. */
export const company = {
	name: 'ProjectSource V.o.F.',
	url: 'https://projectsource.nl'
} as const;

export const links = {
	registry: 'https://registry.atlas-cmdb.com/',
	deviceLibrary: 'https://registry.atlas-cmdb.com/device-templates/',
	github: 'https://github.com/atlas-cmdb',
	website: 'https://github.com/atlas-cmdb/atlas-cmdb.github.io',
	extensionSdk: 'https://github.com/atlas-cmdb/extension-sdk',
	extensions: 'https://github.com/atlas-cmdb/extensions',
	agent: 'https://github.com/atlas-cmdb/agent',
	deviceTemplates: 'https://github.com/atlas-cmdb/device-templates'
} as const;

export interface NavItem {
	label: string;
	href: string;
	/** Leaves the site: opens in the same tab but shows an outgoing-link icon. */
	external?: boolean;
}

export const navigation: NavItem[] = [
	{ label: 'Why Atlas', href: '/#problems' },
	{ label: 'Inventory', href: '/#assets' },
	{ label: 'Data centres', href: '/#datacenter' },
	{ label: 'Integrations', href: '/#integrations' },
	{ label: 'Security', href: '/#security' },
	{ label: 'Docs', href: '/docs/' }
];
