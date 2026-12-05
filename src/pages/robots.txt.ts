import type { APIRoute } from 'astro'
import { SITE } from '~/config'

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap-index.xml', SITE.website)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
