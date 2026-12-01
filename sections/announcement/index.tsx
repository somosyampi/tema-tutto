import type { CSSProperties } from 'react'
import { payment, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Announcement({ settings, store, model }: Props) {
  if (settings.only_home && model.page !== 'home') return null
  const own = (settings.items as Settings[]).filter((item) => item.text)
  const { pix, parcels } = payment(store)
  const items = own.length
    ? own
    : [pix > 0 && { text: `${pix}% de desconto no Pix` }, parcels > 1 && { text: `Parcele em até ${parcels}x sem juros no cartão` }].filter(Boolean) as Settings[]
  if (!items.length) return null

  return (
    <aside className="notice" aria-label="Avisos da loja" style={{ '--s-bg': settings.background ?? undefined, '--s-text': settings.text_color ?? undefined } as CSSProperties}>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item.link ? <Link href={route(item.link, store)}>{item.text}</Link> : item.text}</li>
        ))}
      </ul>
    </aside>
  )
}
