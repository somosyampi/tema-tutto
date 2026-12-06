import { AddKit, CartButton, CartProvider } from '@yampi/store-components/cart'
import { Combos } from '@yampi/store-components/combos'
import { CookieNotice } from '@yampi/store-components/cookie-notice'
import { LandingCountdown } from '@yampi/store-components/landing-countdown'
import { LandingOffer } from '@yampi/store-components/landing-offer'
import { LandingVisitors } from '@yampi/store-components/landing-visitors'
import { ProductView } from '@yampi/store-components/product-view'
import { QuickBuy } from '@yampi/store-components/quick-buy'
import { SearchBox } from '@yampi/store-components/search'
import { Video } from '@yampi/store-components/video'
import type { ComponentType, ReactNode } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { CopyCode } from './copy'
import { Countdown } from './countdown'

const ISLANDS: Record<string, ComponentType<never>> = { AddKit, CartButton, Combos, CookieNotice, CopyCode, Countdown, LandingCountdown, LandingOffer, LandingVisitors, ProductView, QuickBuy, SearchBox, Video }

// ponytail: as ilhas são desenhadas de novo no navegador, não hidratadas: um portal por ilha, todas sob o mesmo
// CartProvider, para dividirem a sacola. Hidratar sem trocar o HTML pede o formato do React Server Components.
const marker = document.querySelector<HTMLScriptElement>('script[data-provider]')
if (marker) {
  const props = JSON.parse(marker.textContent!)
  marker.previousElementSibling?.remove()
  const container = document.createElement('yampi-root')
  marker.replaceWith(container)
  const root = createRoot(container)
  const portals: ReactNode[] = []

  const pending = () =>
    [...document.querySelectorAll<HTMLElement>('yampi-island:not([data-on])')].filter((island) => !island.parentElement?.closest('yampi-island:not([data-on])'))
  for (let islands = pending(); islands.length; islands = pending()) {
    for (const island of islands) {
      const html = island.querySelector('yampi-slot')?.innerHTML
      island.dataset.on = ''
      island.replaceChildren()
      const Component = ISLANDS[island.dataset.c!] as ComponentType<{ children?: ReactNode }>
      const own = JSON.parse(island.dataset.p!)
      const element =
        html === undefined ? (
          <Component {...own} />
        ) : (
          <Component {...own}>
            {/* @ts-expect-error */}
            <yampi-slot dangerouslySetInnerHTML={{ __html: html }} />
          </Component>
        )
      portals.push(createPortal(element, island, String(portals.length)))
    }
    // Na mesma tarefa, senão o navegador pinta as ilhas vazias antes do React.
    flushSync(() => root.render(<CartProvider {...props}>{[...portals]}</CartProvider>))
  }
}
