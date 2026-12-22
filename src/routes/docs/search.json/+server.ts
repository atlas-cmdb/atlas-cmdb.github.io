// The search index, fetched when a visitor first opens the search (src/lib/docs/search.ts).
import { json } from '@sveltejs/kit';
import { searchEntries } from '#lib/server/docs.ts';

export const prerender = true;
export const trailingSlash = 'never';

export const GET = () => json(searchEntries());
