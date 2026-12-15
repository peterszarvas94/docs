import client from './passage.html?raw'
import source from '../../estimate.go?raw'

export const passage = {
  client,
  server: { source, region: 'estimate' },
  preview: import.meta.env.DEV || import.meta.env.DOCS_API === '1' ? 'inline' : false,
} as const
