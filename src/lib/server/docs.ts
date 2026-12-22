// Reads the Markdown pages in src/content/docs at build time. Only prerendering runs this: visitors
// get HTML, and neither the Markdown nor its parser is shipped to the browser.
import { Marked, type Tokens } from 'marked';
import { structure } from '#lib/docs/structure.ts';
import type { DocGroup, DocHeading, DocLink, SearchEntry } from '#lib/docs/types.ts';

const files = import.meta.glob<string>('/src/content/docs/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

interface Doc extends DocLink {
	html: string;
	headings: DocHeading[];
	keywords: string;
	/** The text per heading; the first one is the introduction, without a heading. */
	sections: { id: string; heading: string; text: string }[];
}

const CALLOUTS = { NOTE: 'Note', TIP: 'Tip', WARNING: 'Warning' } as const;

const escapeHtml = (text: string) =>
	text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const plainText = (html: string) =>
	html
		.replace(/<button.*?<\/button>/gs, '')
		.replace(/<\/?(?:code|strong|em|a)\b[^>]*>/g, '')
		.replace(/<[^>]+>/g, ' ')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&amp;/g, '&')
		.replace(/\s+/g, ' ')
		.trim();

const slugify = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-|-$/g, '');

function parse(slug: string, source: string): Doc {
	const match = /^---\n(.*?)\n---\n(.*)$/s.exec(source.replace(/\r\n/g, '\n'));
	if (!match) throw new Error(`docs: ${slug}.md has no frontmatter`);
	const meta = Object.fromEntries(
		match[1].split('\n').map((line) => {
			const colon = line.indexOf(':');
			return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
		})
	);
	if (!meta.title || !meta.description)
		throw new Error(`docs: ${slug}.md needs a title and a description`);

	const headings: DocHeading[] = [];
	const used = new Set<string>();
	const marked = new Marked({
		renderer: {
			heading({ tokens, depth }) {
				if (depth !== 2 && depth !== 3)
					throw new Error(`docs: ${slug}.md may only use ## and ### headings`);
				const html = this.parser.parseInline(tokens);
				const text = plainText(html);
				const base = slugify(text);
				let id = base;
				for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
				used.add(id);
				headings.push({ id, text, depth });
				return `<h${depth} id="${id}"><a class="anchor" href="#${id}">${html}</a></h${depth}>\n`;
			},
			// Wide tables scroll on their own, so the page never does.
			table(token) {
				const cell = (tag: string, item: Tokens.TableCell) =>
					`<${tag}>${this.parser.parseInline(item.tokens)}</${tag}>`;
				const head = token.header.map((item) => cell('th', item)).join('');
				const rows = token.rows
					.map((row) => `<tr>${row.map((item) => cell('td', item)).join('')}</tr>`)
					.join('');
				return `<div class="table" role="region" aria-label="Table" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
			},
			code({ text }) {
				return `<div class="code"><pre tabindex="0"><code>${escapeHtml(text)}</code></pre><button type="button" class="copy" data-copy>Copy</button></div>\n`;
			},
			// > [!NOTE], [!TIP] and [!WARNING], as on GitHub.
			blockquote({ tokens }) {
				const html = this.parser.parse(tokens);
				const callout = /^<p>\[!(NOTE|TIP|WARNING)\]\s*/.exec(html);
				if (!callout) return `<blockquote>${html}</blockquote>\n`;
				const kind = callout[1] as keyof typeof CALLOUTS;
				return `<aside class="callout ${kind.toLowerCase()}"><p class="kind">${CALLOUTS[kind]}</p><p>${html.slice(callout[0].length)}</aside>\n`;
			}
		}
	});
	const html = marked.parse(match[2], { async: false });

	const sections = html.split(/(?=<h[23] id=)/).map((part) => {
		const heading = /^<h[23] id="([^"]+)">(.*?)<\/h[23]>/s.exec(part);
		return heading
			? {
					id: heading[1],
					heading: plainText(heading[2]),
					text: plainText(part.slice(heading[0].length))
				}
			: { id: '', heading: '', text: plainText(part) };
	});

	return {
		slug,
		href: `/docs/${slug}/`,
		title: meta.title,
		description: meta.description,
		keywords: meta.keywords ?? '',
		html,
		headings,
		sections
	};
}

const docs = new Map(
	Object.entries(files).map(([path, source]) => {
		const slug = path.slice(path.lastIndexOf('/') + 1, -'.md'.length);
		return [slug, parse(slug, source)];
	})
);

const order = structure.flatMap((group) => group.pages);
for (const slug of order) if (!docs.has(slug)) throw new Error(`docs: ${slug}.md does not exist`);
for (const slug of docs.keys())
	if (!order.includes(slug)) throw new Error(`docs: add ${slug} to src/lib/docs/structure.ts`);

const toLink = ({ slug, href, title, description }: Doc): DocLink => ({
	slug,
	href,
	title,
	description
});

export const slugs = order;

export const groups: DocGroup[] = structure.map((group) => ({
	...group,
	pages: group.pages.map((slug) => toLink(docs.get(slug)!))
}));

export function getDoc(slug: string) {
	const doc = docs.get(slug);
	if (!doc) return null;
	const index = order.indexOf(slug);
	const neighbour = (at: number) => (order[at] ? toLink(docs.get(order[at])!) : null);
	return {
		...toLink(doc),
		html: doc.html,
		headings: doc.headings,
		group: groups.find((group) => group.pages.some((page) => page.slug === slug))!.title,
		previous: neighbour(index - 1),
		next: neighbour(index + 1)
	};
}

export function searchEntries(): SearchEntry[] {
	return groups
		.flatMap((group) =>
			group.pages.flatMap((page) => {
				const doc = docs.get(page.slug)!;
				return doc.sections.map((section) => ({
					href: section.id ? `${page.href}#${section.id}` : page.href,
					group: group.title,
					page: page.title,
					heading: section.heading,
					keywords: section.id ? '' : doc.keywords,
					text: section.id ? section.text : `${page.description} ${section.text}`
				}));
			})
		)
		.map((entry, id) => ({ id, ...entry }));
}
