import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { guessIcon, Icon } from '../../src/icons'
import { Head, route, Section, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Item = { name: string; href: string; icon: string; image: string | null }

export default function Departments({ settings, store }: Props) {
  const covers = new Map(store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])]).map((category) => [category.id, category.category_cover]))
  const cover = (id?: number) => {
    const found = id === undefined ? null : covers.get(id)
    return found ? https(found) : null
  }
  const own = (settings.items as Settings[]).flatMap((item): Item[] => {
    const category = item.category as CategoryValue | null
    const name = (item.label as string) || category?.name
    const href = item.link ? route(item.link, store) : category && `/${category.slug}`
    if (!name || !href) return []
    return [{ name, href, icon: item.icon && item.icon !== 'auto' ? item.icon : guessIcon(name), image: item.image?.url ?? cover(category?.id) }]
  })
  const items = own.length ? own : store.categories.map((category) => ({ name: category.name, href: `/${category.slug}`, icon: guessIcon(category.name), image: cover(category.id) }))
  if (!items.length) return null

  return (
    <Section name="departments" settings={settings} label={settings.title || 'Departamentos'} style={{ '--tint': settings.tint ?? undefined } as CSSProperties}>
      <Head title={settings.title} />
      <ul className="depts" data-layout={settings.layout}>
        {items.map((item) => (
          <li key={item.href + item.name}>
            <Link href={item.href}>
              <span className="dept-media">{item.image ? <Image src={item.image} alt="" fill sizes="128px" /> : <Icon name={item.icon} />}</span>
              <span className="dept-name">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
