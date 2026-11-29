<script lang="ts">
	interface Props {
		/** Links the brand, usually to the home page. */
		href?: string;
		/** Height of the mark; the name scales with it. */
		size?: string;
		/** Show only the mark (the name is still read by screen readers). */
		hideText?: boolean;
	}

	let { href, size = '2rem', hideText = false }: Props = $props();
</script>

<svelte:element this={href ? 'a' : 'span'} {href} class="brand" style:--brand-size={size}>
	<!-- The Atlas mark in currentColor, so it follows the theme. -->
	<svg viewBox="0 0 613 692" aria-hidden="true" focusable="false">
		<g transform="translate(0,692) scale(0.1,-0.1)" fill="currentColor">
			<path
				d="M2520 6604 c-537 -311 -1132 -654 -1710 -987 -162 -93 -337 -194 -387 -224 -173 -101 -340 -289 -394 -443 l-23 -65 -4 -1488 -4 -1489 22 -61 c58 -159 148 -306 249 -408 72 -72 74 -73 506 -314 341 -191 568 -318 1250 -702 560 -315 553 -312 670 -351 313 -104 674 -78 967 69 138 69 872 485 1783 1011 l310 179 121 122 c67 67 142 154 166 192 84 129 78 42 78 1163 l0 997 -44 77 c-106 187 -263 337 -433 415 -31 15 -66 23 -82 21 -15 -2 -192 -97 -392 -211 -200 -114 -753 -427 -1228 -695 -476 -269 -867 -494 -869 -501 -2 -7 52 -67 120 -134 110 -107 130 -132 167 -207 72 -148 70 -116 71 -1143 l1 -917 -35 -58 c-54 -90 -102 -138 -164 -169 -52 -26 -66 -28 -172 -28 -106 0 -120 2 -172 28 -70 34 -160 114 -182 161 -15 32 -16 153 -14 1423 4 1565 -4 1422 85 1603 39 79 61 109 137 186 77 76 116 106 251 186 243 145 588 345 1150 668 1396 802 1447 832 1438 841 -4 4 -327 194 -718 422 -390 228 -993 579 -1338 781 -345 201 -629 366 -630 366 -1 -1 -247 -143 -547 -316z"
			/>
		</g>
	</svg>
	<span class={['name', hideText && 'visually-hidden']}>Atlas</span>
</svelte:element>

<style lang="scss">
	@use 'mixins' as *;

	.brand {
		display: inline-flex;
		align-items: center;
		gap: calc(var(--brand-size) * 0.35);
		color: var(--color-text);
		text-decoration: none;
		border-radius: var(--radius-sm);
		@include focus-ring;
	}

	svg {
		block-size: var(--brand-size);
		inline-size: auto;
	}

	.name {
		font-size: calc(var(--brand-size) * 0.62);
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	.visually-hidden {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
