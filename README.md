# atlas-cmdb.com

The website of [Atlas](https://github.com/atlas-cmdb), served at <https://atlas-cmdb.com> (the
GitHub organisation site). For now it is a placeholder that links to:

- the extension registry, <https://registry.atlas-cmdb.com/> ([atlas-cmdb/registry](https://github.com/atlas-cmdb/registry));
- the device library, <https://registry.atlas-cmdb.com/device-templates/> ([atlas-cmdb/device-templates](https://github.com/atlas-cmdb/device-templates)).

It is a [SvelteKit](https://svelte.dev/docs/kit) site, prerendered with `adapter-static`. The
**publish** workflow checks, builds and deploys `build/` to Pages on every push to `main`.

## Structure

Modelled on Atlas's client-lib: small components grouped by role, styled with Sass on top of CSS
custom-property tokens.

```
src/lib/site.ts                  links and navigation, defined once
src/lib/styles/
  _config.scss                   theme variables (!default, override with `@use 'config' with (...)`)
  _mixins.scss                   min-width breakpoints, focus ring, surface, motion; no CSS output
  base/_tokens.scss              CSS custom properties; light and dark through light-dark()
  base/_reset.scss, _typography.scss
  app.scss                       global entry, imported by src/routes/+layout.svelte
src/lib/components/
  shell/      Navbar, Footer
  layout/     Container, Section, SectionHeader, Hero
  display/    Card, CardGrid (auto-fill grid; cards adapt with container queries)
  actions/    Button
  branding/   Brand (the Atlas mark in currentColor)
  icons/      Icon (Bootstrap Icons inlined as SVG; add names to icons.ts)
src/routes/   +layout.svelte (shell), +page.svelte (home)
```

Components use `<style lang="scss">` with `@use 'mixins' as *;` (`src/lib/styles` is a Sass load
path) and only the custom properties from `base/_tokens.scss`, so a theme change is a change in
`_config.scss`. Fonts: Poppins, as in Atlas.

```sh
npm install
npm run dev      # http://localhost:5173
npm run check    # svelte-check
npm run build    # build/, what Pages serves
```
