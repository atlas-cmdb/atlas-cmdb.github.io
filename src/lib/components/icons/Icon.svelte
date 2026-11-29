<script lang="ts">
	import { icons, type IconName } from './icons';

	interface Props {
		icon: IconName;
		/** CSS size; the icon scales with the surrounding text by default. */
		size?: string;
		/** Readable name; without it the icon is decorative and hidden from screen readers. */
		label?: string;
		class?: string;
	}

	let { icon, size = '1em', label, class: className }: Props = $props();
</script>

<span
	class={['icon', className]}
	style:--icon-size={size}
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
>
	<!-- Trusted markup: the SVG files of the bootstrap-icons package. -->
	{@html icons[icon]}
</span>

<style lang="scss">
	.icon {
		display: inline-flex;
		flex: none;
		inline-size: var(--icon-size);
		block-size: var(--icon-size);

		:global(svg) {
			inline-size: 100%;
			block-size: 100%;
		}
	}
</style>
