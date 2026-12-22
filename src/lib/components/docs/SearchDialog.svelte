<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '../icons/Icon.svelte';
	import { loadSearch, type Search } from '../../docs/search';
	import { searchDialog } from '../../docs/search-dialog.svelte';

	interface Props {
		/** Shown before anything is typed. */
		suggestions: { title: string; href: string }[];
	}

	let { suggestions }: Props = $props();

	let dialog: HTMLDialogElement;
	let list = $state<HTMLElement>();
	let query = $state('');
	let active = $state(0);
	let search = $state.raw<Search>();
	let failed = $state(false);

	const term = $derived(query.trim());
	const results = $derived(search && term ? search(term) : []);
	const status = $derived.by(() => {
		if (!term) return '';
		if (failed) return 'The search could not be loaded. Check your connection and try again.';
		if (!search) return 'Loading…';
		if (!results.length) return `Nothing found for “${term}”. Try another word.`;
		return `${results.length} ${results.length === 1 ? 'result' : 'results'}`;
	});

	async function load() {
		failed = false;
		try {
			search = await loadSearch();
		} catch {
			failed = true;
		}
	}

	$effect(() => {
		if (searchDialog.open && !dialog.open) {
			dialog.showModal();
			load();
		} else if (!searchDialog.open && dialog.open) dialog.close();
	});

	function onWindowKeydown(event: KeyboardEvent) {
		const target = event.target as HTMLElement;
		const typing = target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
		const slash = event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey;
		const commandK = event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey);
		if (!slash && !commandK) return;
		event.preventDefault();
		searchDialog.open = true;
	}

	function onInputKeydown(event: KeyboardEvent) {
		if (event.isComposing || !results.length) return;
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			const step = event.key === 'ArrowDown' ? 1 : -1;
			active = (active + step + results.length) % results.length;
			list?.children[active]?.scrollIntoView({ block: 'nearest' });
		} else if (event.key === 'Enter') {
			event.preventDefault();
			const { href } = results[active];
			searchDialog.open = false;
			// eslint-disable-next-line svelte/no-navigation-without-resolve
			goto(href);
		}
	}
</script>

<svelte:window onkeydown={onWindowKeydown} />

<!-- A click on the dialog itself is a click beside the panel, on the backdrop. -->
<dialog
	bind:this={dialog}
	aria-label="Search the docs"
	onclose={() => (searchDialog.open = false)}
	onclick={(event) => {
		if (event.target === dialog) searchDialog.open = false;
	}}
>
	<div class="panel">
		<div class="field">
			<Icon icon="search" />
			<!-- svelte-ignore a11y_autofocus (the dialog exists to type in) -->
			<input
				type="search"
				placeholder="Search the docs"
				aria-label="Search the docs"
				role="combobox"
				aria-expanded={results.length > 0}
				aria-controls="docs-search-results"
				aria-activedescendant={results.length ? `docs-result-${active}` : undefined}
				aria-autocomplete="list"
				autocomplete="off"
				autocapitalize="off"
				spellcheck="false"
				enterkeyhint="go"
				autofocus
				bind:value={query}
				oninput={() => {
					active = 0;
					if (failed) load();
				}}
				onkeydown={onInputKeydown}
			/>
			<button type="button" onclick={() => (searchDialog.open = false)}>Close</button>
		</div>

		<p class={['status', { quiet: results.length > 0 }]} role="status">{status}</p>

		<div class="scroll">
			{#if !term}
				<p class="hint">Often looked for</p>
				<ul class="suggestions">
					{#each suggestions as suggestion (suggestion.href)}
						<li>
							<a href={suggestion.href} onclick={() => (searchDialog.open = false)}>
								{suggestion.title}
							</a>
						</li>
					{/each}
				</ul>
			{/if}
			<div
				id="docs-search-results"
				class="results"
				role="listbox"
				aria-label="Results"
				bind:this={list}
			>
				{#each results as result, i (result.href)}
					<a
						id="docs-result-{i}"
						role="option"
						aria-selected={i === active}
						tabindex="-1"
						href={result.href}
						onclick={() => (searchDialog.open = false)}
						onpointermove={() => (active = i)}
					>
						<span class="trail">{result.trail}</span>
						<span class="title">{result.title}</span>
						<span class="excerpt">
							{#each result.excerpt as piece, n (n)}{#if piece.match}<mark>{piece.text}</mark
									>{:else}{piece.text}{/if}{/each}
						</span>
					</a>
				{/each}
			</div>
		</div>
	</div>
</dialog>

<style lang="scss">
	@use 'mixins' as *;

	// Phones: the whole screen, so the keyboard leaves room for results.
	dialog {
		inline-size: 100%;
		max-inline-size: none;
		block-size: 100dvh;
		max-block-size: none;
		margin: 0;
		padding: 0;
		border: 0;
		background: var(--color-surface);
		color: var(--color-text);

		&::backdrop {
			background: rgb(0 0 0 / 50%);
			backdrop-filter: blur(3px);
		}

		@include min-width(md) {
			inline-size: min(40rem, 100% - 2 * var(--space-6));
			block-size: fit-content;
			margin: 12dvh auto auto;
			border: 1px solid var(--color-border);
			border-radius: var(--radius-lg);
			box-shadow: var(--shadow-raised);
		}
	}

	.panel {
		display: flex;
		flex-direction: column;
		block-size: 100%;

		@include min-width(md) {
			max-block-size: 70dvh;
		}
	}

	.field {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-3) var(--space-4);
		border-block-end: 1px solid var(--color-border);
		color: var(--color-text-secondary);
	}

	input {
		flex: 1;
		min-inline-size: 0;
		padding-block: var(--space-2);
		border: 0;
		outline: none; // the caret and the dialog around it show where you are
		background: none;
		color: var(--color-text);
		font-size: 1rem; // smaller makes iOS zoom in
		appearance: none;

		&::-webkit-search-cancel-button {
			display: none;
		}
	}

	button {
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		background: none;
		color: var(--color-text);
		font-size: var(--font-size-small);
		cursor: pointer;
		@include focus-ring;
	}

	.scroll {
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 0 var(--space-3) var(--space-3);
	}

	.status {
		padding: var(--space-4);
		color: var(--color-text-secondary);
		font-size: var(--font-size-small);

		&:empty {
			padding: 0;
		}

		&.quiet {
			padding-block: var(--space-2);
		}
	}

	.hint {
		padding: var(--space-4) var(--space-3) var(--space-2);
		color: var(--color-text-secondary);
		font-size: var(--font-size-small);
	}

	.suggestions {
		padding: 0;
		list-style: none;

		a {
			color: inherit;
			text-decoration: none;

			&:hover {
				background: var(--color-primary-soft);
			}
		}
	}

	.suggestions a,
	.results a {
		display: grid;
		gap: var(--space-1);
		padding: var(--space-3);
		border-radius: var(--radius-md);
		@include focus-ring;

		&:focus-visible {
			outline-offset: -2px;
		}
	}

	.results a {
		color: inherit;
		text-decoration: none;

		&[aria-selected='true'] {
			background: var(--color-primary-soft);
		}
	}

	.trail,
	.excerpt {
		color: var(--color-text-secondary);
		font-size: var(--font-size-small);
	}

	.title {
		font-weight: 600;
	}

	.excerpt {
		overflow-wrap: anywhere;
	}

	mark {
		background: none;
		color: var(--color-primary-strong);
		font-weight: 600;
	}
</style>
