# atlas-cmdb.com

The website of [Atlas](https://github.com/atlas-cmdb), served at <https://atlas-cmdb.com> (the
GitHub organisation site). For now it is a placeholder that links to:

- the extension registry, <https://registry.atlas-cmdb.com/> ([atlas-cmdb/registry](https://github.com/atlas-cmdb/registry));
- the device library, <https://registry.atlas-cmdb.com/device-templates/> ([atlas-cmdb/device-templates](https://github.com/atlas-cmdb/device-templates)).

It is a [SvelteKit](https://svelte.dev/docs/kit) site, prerendered with `adapter-static`. The
**publish** workflow checks, builds and deploys `build/` to Pages on every push to `main`.

```sh
npm install
npm run dev      # http://localhost:5173
npm run check    # svelte-check
npm run build    # build/, what Pages serves
```
