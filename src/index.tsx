import type { Model } from '@yampi/storefront-core/model'
import { renderToReadableStream } from 'react-dom/server'
import fonts from '../styles/fonts.css'
import theme from '../styles/theme.css'
import { Page, PageSections } from './page'

const css = fonts + theme

const PRELOAD = '</_yampi/tema/fonts/78eb2d37ccba2007-s.p.00r2o6pv87vbs.woff2>; rel=preload; as=font; type="font/woff2"; crossorigin'

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/assets/theme.css') return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
    if ((pathname !== '/render' && pathname !== '/render-section') || request.method !== 'POST') return new Response(null, { status: 404 })

    const model = await request.json<Model>()
    if (pathname === '/render-section') return new Response(await renderToReadableStream(<PageSections model={model} />), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    const stream = await renderToReadableStream(<Page model={model} />)
    return new Response(stream, { headers: { 'content-type': 'text/html; charset=utf-8', link: PRELOAD } })
  },
} satisfies ExportedHandler
