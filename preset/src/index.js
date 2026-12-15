/** @returns {import('@astrojs/starlight/types').StarlightPlugin} */
export default function docs() {
  return {
    name: '@peterszarvas94/docs',
    hooks: {
      'config:setup'({ config, updateConfig }) {
        updateConfig({
          components: {
            SiteTitle: '@peterszarvas94/docs/SiteTitle.astro',
            ...config.components,
          },
          customCss: ['@peterszarvas94/docs/theme.css', ...(config.customCss ?? [])],
          expressiveCode: config.expressiveCode ?? { defaultProps: { wrap: true } },
          head: [
            { tag: 'meta', attrs: { name: 'color-scheme', content: 'light dark' } },
            ...(config.head ?? []),
          ],
        })
      },
    },
  }
}
