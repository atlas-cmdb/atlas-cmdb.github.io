// URLs and navigation of the site, defined once for the navbar, the pages and the footer.
export const links = {
	registry: 'https://registry.atlas-cmdb.com/',
	deviceLibrary: 'https://registry.atlas-cmdb.com/device-templates/',
	github: 'https://github.com/atlas-cmdb',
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
	{ label: 'Assets', href: '/#assets' },
	{ label: 'Data centres', href: '/#datacenter' },
	{ label: 'Extensions', href: '/#extensions' },
	{ label: 'Resources', href: '/#resources' },
	{ label: 'Registry', href: links.registry, external: true }
];
