// Search in the browser: the site is static, so there is no server to ask, and what visitors type
// never leaves their device. The index and the library load on first use.
import type { SearchEntry } from './types.ts';

export interface SearchResult {
	href: string;
	title: string;
	/** Where the result is: the group, and the page when the title is a heading. */
	trail: string;
	/** An excerpt around the first match, cut into matching and other pieces. */
	excerpt: { text: string; match: boolean }[];
}

export type Search = (query: string) => SearchResult[];

const EXCERPT_LENGTH = 130;
const MAX_RESULTS = 12;

let loading: Promise<Search> | undefined;

/** Loads the index once. A failed attempt is forgotten, so the next call tries again. */
export function loadSearch(): Promise<Search> {
	loading ??= create().catch((cause) => {
		loading = undefined;
		throw cause;
	});
	return loading;
}

async function create(): Promise<Search> {
	const [{ default: MiniSearch }, response] = await Promise.all([
		import('minisearch'),
		fetch('/docs/search.json')
	]);
	if (!response.ok) throw new Error(`The search index answered ${response.status}`);
	const entries: SearchEntry[] = await response.json();
	const index = new MiniSearch<SearchEntry>({
		fields: ['page', 'heading', 'keywords', 'text'],
		searchOptions: {
			boost: { page: 5, heading: 4, keywords: 3 },
			prefix: true,
			// Typing errors, in words long enough to still mean one thing.
			fuzzy: (term) => (term.length > 4 ? 0.2 : false),
			// A page itself goes before its sections when both match by name.
			boostDocument: (id) => (entries[id as number].heading ? 1 : 1.3)
		}
	});
	index.addAll(entries);

	return (query) => {
		const all = index.search(query, { combineWith: 'AND' });
		const hits = all.length ? all : index.search(query);
		return hits.slice(0, MAX_RESULTS).map((hit) => {
			const entry = entries[hit.id as number];
			return {
				href: entry.href,
				title: entry.heading || entry.page,
				trail: entry.heading ? `${entry.group} › ${entry.page}` : entry.group,
				excerpt: excerpt(entry.text, hit.terms)
			};
		});
	};
}

function excerpt(text: string, terms: string[]): SearchResult['excerpt'] {
	const words = terms
		.toSorted((a, b) => b.length - a.length)
		.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
	const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(${words.join('|')})`, 'giu');
	const first = Math.max(0, text.search(pattern));
	// Start a little before the match, at a word.
	const start = first > 40 ? text.indexOf(' ', first - 40) + 1 : 0;
	const more = start + EXCERPT_LENGTH < text.length;
	const cut = more
		? text.slice(start, text.lastIndexOf(' ', start + EXCERPT_LENGTH))
		: text.slice(start);
	const pieces = cut.split(pattern).map((piece, i) => ({ text: piece, match: i % 2 === 1 }));
	return [
		{ text: start ? '… ' : '', match: false },
		...pieces,
		{ text: more ? ' …' : '', match: false }
	].filter((piece) => piece.text);
}
