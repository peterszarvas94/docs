// Use the same base for Astro, hand-written Markdown links and public assets.
export const base = (process.env.BASE_PATH || '').replace(/\/+$/, '')
if (base && !/^(?:\/[a-zA-Z0-9_~-]+)+$/.test(base)) {
  throw new Error('BASE_PATH must start with / and contain URL-safe path segments')
}

// Sätteri runs this on Markdown and MDX, leaving instructional code intact.
function localUrl(node) {
  if (/^\/(?!\/)/.test(node.url)) return { ...node, url: base + node.url }
}

export const docsLinks = {
  name: 'docs-links',
  link: localUrl,
  image: localUrl,
  definition: localUrl,
}
