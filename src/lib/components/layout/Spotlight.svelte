<script lang="ts">
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';
	import Icon from '../icons/Icon.svelte';

	interface Props {
		id?: string;
		eyebrow?: string;
		title: string;
		description: string;
		/** Short benefits, shown as a checklist. */
		points?: string[];
		/** Puts the media on the left on wide screens, to alternate down the page. */
		reverse?: boolean;
		/** Usually a `Screenshot`. */
		media: Snippet;
	}

	let { id, eyebrow, title, description, points = [], reverse = false, media }: Props = $props();

	const headingId = $derived(id ? `${id}-title` : undefined);
</script>

<section {id} class="spotlight" aria-labelledby={headingId}>
	<Container>
		<div class={['layout', { reverse }]}>
			<div class="text">
				{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
				<h2 id={headingId}>{title}</h2>
				<p class="description">{description}</p>
				{#if points.length}
					<ul>
						{#each points as point (point)}
							<li><span class="check"><Icon icon="check2" /></span>{point}</li>
						{/each}
					</ul>
				{/if}
			</div>
			<div class="media">{@render media()}</div>
		</div>
	</Container>
</section>

<style lang="scss">
	@use 'mixins' as *;

	.spotlight {
		padding-block: calc(var(--space-section) / 2);
	}

	.layout {
		display: grid;
		// minmax(0, …): wide content such as the screenshot frame may not stretch the column.
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-8);
		align-items: center;

		@include min-width(lg) {
			grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
			gap: var(--space-12);

			&.reverse {
				grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);

				.media {
					order: -1;
				}
			}
		}
	}

	.text {
		display: grid;
		gap: var(--space-4);
	}

	.eyebrow {
		color: var(--color-primary-strong);
		font-size: var(--font-size-small);
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.description {
		color: var(--color-text-secondary);
		font-size: var(--font-size-lead);
	}

	ul {
		display: grid;
		gap: var(--space-3);
		margin-block-start: var(--space-2);
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		align-items: start;
		gap: var(--space-3);
	}

	.check {
		display: inline-grid;
		flex: none;
		place-items: center;
		inline-size: 1.5rem;
		block-size: 1.5rem;
		margin-block-start: 0.05rem;
		border-radius: 50%;
		background: var(--color-primary-soft);
		color: var(--color-primary-strong);
		font-size: 0.85rem;
	}
</style>
