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
  docs/       the sidebar and the search of /docs
src/content/docs/  the documentation, one Markdown file per page
src/lib/docs/      its order (structure.ts) and the search
src/routes/   +layout.svelte (shell), +page.svelte (home), docs/
```

Components use `<style lang="scss">` with `@use 'mixins' as *;` (`src/lib/styles` is a Sass load
path) and only the custom properties from `base/_tokens.scss`, so a theme change is a change in
`_config.scss`. Fonts: Poppins, as in Atlas.

## Link previews

Every page uses `src/lib/components/Seo.svelte` once, for its title, description, address and what
apps show when someone shares the link (Open Graph). Keep a description within 125
characters, or previews cut it off. The images are `static/og/site.png` and
`docs.png`, made from `og/card.html`. To make them again, open `og/card.html#site` and `og/card.html#docs`
in Chrome or Edge, set the device toolbar to 1200x630 at a pixel ratio of 1, and choose *Capture
screenshot* in its menu.

## Documentation

<https://atlas-cmdb.com/docs/> comes from `src/content/docs/<page>.md`. To add a page, create the
file and put its name in `src/lib/docs/structure.ts`, which sets the order of the sidebar.

```md
---
title: Shown in the sidebar and as the heading
description: One line, shown under the title and in search
keywords: other words people search for, not shown
---

Start headings at `##`. `> [!NOTE]`, `> [!TIP]` and `> [!WARNING]` make a coloured block.
```

A screenshot goes on a line of its own, with a description for people who can't see it and a caption:

```md
![The Members tab with five members](docs-members "The **Members** tab (1) and **Add member** (2).")
```

That shows `static/screenshots/docs-members-light.webp` or `-dark.webp`, whichever fits the theme, so
make both. Take them in a window 1280 px wide at 1.25 device pixels per pixel, use made-up data only
(the site uses "Harbour Hosting"), and convert them with `cwebp -q 82`. The build fails when one is
missing.

`src/content/docs-later/` holds pages that are written but not published yet: the section "Installing
and running". To publish one, move it to `src/content/docs/` and its screenshots to
`static/screenshots/`, and add it to the structure.

Pages are rendered at build time (`src/lib/server/docs.ts`). The build also writes the search index,
`/docs/search.json`; searching happens in the browser. The build fails on a page that is missing from
the structure, and on a link to a page or heading that does not exist.

```sh
npm install
npm run dev      # http://localhost:5173
npm run check    # svelte-check
npm run build    # build/, what Pages serves
```
