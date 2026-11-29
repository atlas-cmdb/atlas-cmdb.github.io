import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			// <style lang="scss"> in components
			preprocess: vitePreprocess(),
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// GitHub Pages: every page is prerendered into build/ (see src/routes/+layout.ts); Pages
			// answers unknown paths with 404.html.
			adapter: adapter({ fallback: '404.html' })
		})
	],
	css: {
		preprocessorOptions: {
			scss: {
				// Components write `@use 'mixins' as *;`. Relative to the project root, where Vite runs.
				loadPaths: ['src/lib/styles']
			}
		}
	}
});
