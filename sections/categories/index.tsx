import { https } from '@yampi/store-components/lib/home'
import type { CategoryValue, Store } from '@yampi/storefront-core/model'
import { EXAMPLE_IMAGE, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const EXAMPLES = [1, 2, 3, 4].map((id) => ({ id: -id, name: 'Categoria', href: '/', cover: EXAMPLE_IMAGE }))

function tiles(store: Store, items: { category: CategoryValue | null; image: { url: string } | null }[]) {
  const covers = new Map(store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])]).map((category) => [category.id, category.category_cover]))
  return items.flatMap(({ category, image }) => {
    if (!category) return []
    const cover = image?.url ?? covers.get(category.id)
    return [{ id: category.id, name: category.name, href: `/${category.slug}`, cover: cover ? https(cover) : null }]
  })
}

export default function Categories({ settings, store, preview }: Props) {
  const found = tiles(store, settings.items)
  const categories = found.length || !preview ? found : EXAMPLES
  const { title, names = true } = settings
  if (!categories.length) return null

  return (
    <section className="categories">
      {title && <h2>{title}</h2>}
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            <Link href={category.href}>
              <span className="category-cover">{category.cover && <Image src={category.cover} alt="" fill sizes="(min-width: 900px) 16vw, 40vw" />}</span>
              <span className={names || !category.cover ? 'category-name' : 'sr-only'}>{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
