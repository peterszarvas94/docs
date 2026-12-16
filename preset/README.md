# @peterszarvas94/docs

A compact theme and live example component for Astro Starlight. Starlight handles content, navigation, search, themes, code highlighting and tabs.

## Use the plugin

Install the preset tarball in a Starlight site with compatible Astro and Starlight versions (see `peerDependencies`). Add the plugin to the existing Starlight configuration:

```js
import docs from '@peterszarvas94/docs'

starlight({
  title: 'Field guide',
  plugins: [docs()],
  customCss: ['./src/brand.css'],
  sidebar: [
    { label: 'Guide', items: [{ slug: '' }, { autogenerate: { directory: 'guide' } }] },
    { label: 'Examples', items: [{ autogenerate: { directory: 'examples' } }] },
  ],
})
```

Each top-level sidebar group gets a desktop link to its first page. Starlight’s mobile menu uses the same groups. An explicit `components.SiteTitle` override takes precedence over these links.

Set the accent in the site’s stylesheet. Choose colors that contrast with the page in each theme:

```css
:root {
  --docs-accent: #006c60;
  --docs-accent-dark: #70e3c9;
}
```

Pages use a 43rem reading column. For a table or demo, add `class="docs-wide"` to a wrapper in MDX or pass `wide` to `LiveExample` to expand the page to 60rem. Set `tableOfContents: false` in frontmatter to free the right column.

Code and small section labels (`.docs-label`) use the bundled OpenMono font under the [SIL Open Font License](src/fonts/OFL.txt).

Studio sites can opt into `components.SiteTitle: '@peterszarvas94/docs/StudioTitle.astro'`. For an editor homepage, override `Hero` and put the live editor inside `EditorHero` from `@peterszarvas94/docs/EditorHero.astro`. It lays out the Starlight hero and editor together, keeping the mobile menu.

For a subpath, set `BASE_PATH=/manual` at build time. Import `{ base, docsLinks }` from `@peterszarvas94/docs/paths` in the Astro config, set `base: base || '/'`, and add `docsLinks` to Sätteri’s `mdastPlugins`. Prefix hand-written links in components with `import.meta.env.BASE_URL` as well.

## Show a working example

In an MDX page, import checked-in source with Vite’s `?raw` suffix. Paths are relative to the importing file:

```mdx
import LiveExample from '@peterszarvas94/docs/LiveExample.astro'
import client from '../../../examples/passage.html?raw'
import source from '../../../../estimate.go?raw'

<LiveExample client={client} server={{ source, region: 'estimate' }} wide />
```

The component renders trusted HTML as the preview and passes the same string to Starlight’s `Code`. Include any required browser scripts in the snippet or import page-specific dependencies from a local Astro component. The preview is excluded from search.

- Omit `server` for browser-only examples. With `server`, put `// region estimate` and `// endregion` on separate lines around the Go handler. Missing files, empty snippets and missing, duplicate or unclosed regions fail the build.
- Use `preview={false}` to show only source. Use `preview="isolated"` with a descriptive `title` for a standalone HTML document in a same-origin `srcdoc` frame, for example to register a classic script separately. Use root-relative URLs for assets and endpoints.
- Both preview modes execute trusted code with the site’s origin. Never pass user input as `client`.
