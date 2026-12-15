import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import docs from '@peterszarvas94/docs'

export default defineConfig({
  site: process.env.DOCS_SITE,
  integrations: [
    starlight({
      title: 'Docs',
      logo: { src: './public/docs.svg', alt: '' },
      favicon: '/docs.svg',
      plugins: [docs()],
      customCss: ['./src/brand.css'],
      sidebar: [
        { label: 'Guide', items: [{ slug: '' }, { autogenerate: { directory: 'guide' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        { label: 'Examples', items: [{ autogenerate: { directory: 'examples' } }] },
      ],
    }),
  ],
  server: {
    host: '::',
    allowedHosts: process.env.DOCS_HOST ? [process.env.DOCS_HOST] : [],
  },
  vite: {
    server: {
      strictPort: true,
      proxy: { '/api/': `http://127.0.0.1:${process.env.API_PORT || 4322}` },
    },
  },
})
