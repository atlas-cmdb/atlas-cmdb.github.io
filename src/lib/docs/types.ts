/** A page as the sidebar, the overview and the pager show it. */
export interface DocLink {
	slug: string;
	href: string;
	title: string;
	description: string;
}

export interface DocGroup {
	id: string;
	title: string;
	description: string;
	icon: import('#lib/components/icons/icons.ts').IconName;
	pages: DocLink[];
}

/** A heading in "On this page". */
export interface DocHeading {
	id: string;
	text: string;
	depth: 2 | 3;
}

/** One searchable piece: the introduction of a page, or the text under one of its headings. */
export interface SearchEntry {
	id: number;
	href: string;
	group: string;
	page: string;
	/** Empty for the introduction. */
	heading: string;
	/** Other words people search for, from the page's frontmatter. */
	keywords: string;
	text: string;
}
