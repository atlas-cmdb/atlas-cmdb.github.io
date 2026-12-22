<!--
  @component
  What search engines and link previews (Open Graph) show of a page. Every page uses it once.
  The images are 1200x630 PNGs in static/og; see "Link previews" in the README.
-->
<script lang="ts">
	import { origin } from '#lib/site.ts';

	const images = {
		site: 'Atlas: know what you run, where it runs. A button says: see what it does. Next to it the overview of an inventory in Atlas.',
		docs: 'Atlas documentation: how Atlas works. A button says: read the docs. Next to it the list of services in Atlas.'
	};

	interface Props {
		/** For the browser tab and search results, with the name of the site. */
		title: string;
		/** For link previews, which show the name of the site apart from the title. */
		heading?: string;
		/** At most 125 characters: link previews cut off the rest. */
		description: string;
		/** The path of the page, with the slash at the end. */
		path: string;
		image?: keyof typeof images;
		type?: 'website' | 'article';
	}

	let {
		title,
		heading = title,
		description,
		path,
		image = 'site',
		type = 'website'
	}: Props = $props();

	const url = $derived(origin + path);
	const imageUrl = $derived(`${origin}/og/${image}.png`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={image === 'docs' ? 'Atlas docs' : 'Atlas CMDB'} />
	<meta property="og:locale" content="en_GB" />
	<meta property="og:title" content={heading} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={images[image]} />
	<!-- X and others take the rest from the tags above. -->
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
