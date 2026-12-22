<script lang="ts">
	import '@fontsource/poppins/400.css';
	import '@fontsource/poppins/500.css';
	import '@fontsource/poppins/600.css';
	import '@fontsource/poppins/700.css';
	import '#lib/styles/app.scss';
	import Navbar from '#lib/components/shell/Navbar.svelte';
	import Footer from '#lib/components/shell/Footer.svelte';
	import { company, navigation } from '#lib/site.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<!-- Browsers take the SVG; the others are for services and devices that don't read SVG. -->
	<link rel="icon" href="/favicon.ico" sizes="48x48" />
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
	<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="theme-color" content="#4db6ac" />
	<meta name="author" content={company.name} />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<Navbar items={navigation} />
<main id="main">
	{@render children()}
</main>
<Footer />

<style lang="scss">
	.skip-link {
		position: absolute;
		inset-inline-start: var(--space-4);
		inset-block-start: var(--space-2);
		z-index: 20;
		padding: var(--space-2) var(--space-4);
		border-radius: var(--radius-pill);
		background: var(--color-primary);
		color: var(--color-on-primary);
		translate: 0 -200%;

		&:focus-visible {
			translate: 0;
		}
	}
</style>
