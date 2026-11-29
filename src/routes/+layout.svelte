<script lang="ts">
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href="/atlas-mark-light.svg" type="image/svg+xml" />
</svelte:head>

{@render children()}

<style>
	:global(:root) {
		color-scheme: light dark;
	}
	:global(body) {
		font:
			16px/1.5 system-ui,
			sans-serif;
		max-width: 46rem;
		margin: 3rem auto;
		padding: 0 1rem;
		color: #1f2328;
	}
	:global(a) {
		color: #0969da;
	}
	@media (prefers-color-scheme: dark) {
		:global(body) {
			background: #0d1117;
			color: #e6edf3;
		}
		:global(a) {
			color: #4493f8;
		}
	}
</style>
