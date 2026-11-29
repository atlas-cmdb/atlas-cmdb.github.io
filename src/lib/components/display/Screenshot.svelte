<script lang="ts">
	interface Props {
		/**
		 * File name in static/screenshots/ without suffix: `<name>-light.webp` and `<name>-dark.webp`
		 * are shown with the matching theme.
		 */
		name: string;
		alt: string;
		/** Address shown in the browser frame. */
		url?: string;
		/** Pixel size of the image files, so the page reserves the space before they load. */
		width?: number;
		height?: number;
		/** Load right away (the hero); everything else loads when scrolled near. */
		eager?: boolean;
	}

	let { name, alt, url = 'atlas.example.com', width = 1600, height = 1000, eager = false }: Props =
		$props();

	const loading = $derived(eager ? 'eager' : 'lazy');
</script>

<figure class="screenshot">
	<div class="chrome" aria-hidden="true">
		<span class="dots"><i></i><i></i><i></i></span>
		<span class="address">{url}</span>
	</div>
	<div class="viewport">
		<img
			class="light"
			src="/screenshots/{name}-light.webp"
			{alt}
			{width}
			{height}
			{loading}
			decoding="async"
		/>
		<img
			class="dark"
			src="/screenshots/{name}-dark.webp"
			{alt}
			{width}
			{height}
			{loading}
			decoding="async"
		/>
	</div>
</figure>

<style lang="scss">
	@use 'mixins' as *;

	.screenshot {
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-surface);
		box-shadow:
			0 1px 2px light-dark(rgb(16 24 40 / 6%), rgb(0 0 0 / 40%)),
			0 24px 60px -20px light-dark(rgb(16 24 40 / 28%), rgb(0 0 0 / 70%));
	}

	.chrome {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-2) var(--space-3);
		border-block-end: 1px solid var(--color-border);
	}

	.dots {
		display: flex;
		gap: 0.35rem;

		i {
			inline-size: 0.6rem;
			block-size: 0.6rem;
			border-radius: 50%;
			background: color-mix(in oklab, var(--color-text-secondary) 35%, transparent);
		}
	}

	.address {
		flex: 1;
		min-inline-size: 0;
		max-inline-size: 22rem;
		margin-inline: auto;
		padding: 0.15rem var(--space-3);
		overflow: hidden;
		border-radius: var(--radius-pill);
		background: color-mix(in oklab, var(--color-text-secondary) 10%, transparent);
		color: var(--color-text-secondary);
		font-family: var(--font-family-code);
		font-size: 0.75rem;
		text-align: center;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	img {
		inline-size: 100%;
		block-size: auto;
	}

	// One image per theme; the other is not displayed (and, being lazy, not downloaded).
	.dark {
		display: none;
	}

	.viewport {
		@include dark {
			.light {
				display: none;
			}
			.dark {
				display: block;
			}
		}
	}
</style>
