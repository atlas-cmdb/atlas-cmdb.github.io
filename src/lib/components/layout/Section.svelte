<script lang="ts">
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';
	import SectionHeader from './SectionHeader.svelte';

	interface Props {
		/** Anchor for in-page links (`/#id`). */
		id?: string;
		eyebrow?: string;
		title?: string;
		description?: string;
		/** A tinted background, to set the section apart from its neighbours. */
		tinted?: boolean;
		children: Snippet;
	}

	let { id, eyebrow, title, description, tinted = false, children }: Props = $props();

	const headingId = $derived(id ? `${id}-title` : undefined);
</script>

<section {id} class={{ tinted }} aria-labelledby={title ? headingId : undefined}>
	<Container>
		{#if title}
			<SectionHeader id={headingId} {eyebrow} {title} {description} />
		{/if}
		{@render children()}
	</Container>
</section>

<style lang="scss">
	section {
		padding-block: var(--space-section);

		&.tinted {
			background: var(--color-surface);
			border-block: 1px solid var(--color-border);
		}
	}
</style>
