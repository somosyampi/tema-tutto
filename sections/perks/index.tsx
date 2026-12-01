import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { route, Section, withPayment, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Perks({ settings, store }: Props) {
  const items = (settings.items as Settings[])
    .map((item) => ({ ...item, title: withPayment(item.title, store), text: withPayment(item.text, store) }))
    .filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Section name="perks" settings={settings} label="Benefícios" attrs={{ 'data-layout': settings.layout }} style={{ '--perk-icon': settings.icon_color ?? undefined } as CSSProperties}>
      <ul className="perks">
        {items.map((item, index) => {
          const body = (
            <>
              <Icon name={item.icon ?? 'truck'} />
              <span>
                {item.title && <strong>{item.title}</strong>}
                {item.text && <small>{item.text}</small>}
              </span>
            </>
          )
          return <li key={index}>{item.link ? <Link href={route(item.link, store)}>{body}</Link> : body}</li>
        })}
      </ul>
    </Section>
  )
}
