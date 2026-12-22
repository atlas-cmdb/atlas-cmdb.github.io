import { error } from '@sveltejs/kit';
import { getDoc, slugs } from '#lib/server/docs.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => slugs.map((slug) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const doc = getDoc(params.slug);
	if (!doc) error(404, 'This page does not exist');
	return { doc };
};
