import type { Banner } from '@useyampi/store-components/lib/home'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { cardOptions, ExampleCards, Products } from '../../src/card'
import { Art, Head, Hint, Section, type Props } from '../../src/shared'

export default function Shelf({ settings, store, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = (collection?.products ?? []).slice(0, settings.limit ?? 10)
  const columns = Number(settings.columns) || 5
  const banner = (settings.banner as Banner[])[0]

  if (!collection || !products.length)
    return (
      preview && (
        <Section name="shelf" settings={settings}>
          <Head title={settings.title || 'Vitrine de produtos'} subtitle={settings.subtitle} />
          <ExampleCards columns={columns} count={columns} />
          <Hint>Escolha uma coleção para mostrar os produtos dela.</Hint>
        </Section>
      )
    )

  const title = settings.title || collection.name

  return (
    <Section name="shelf" settings={settings} label={title}>
      <Head title={title} subtitle={settings.subtitle} link={settings.link_label ? { label: settings.link_label, href: `/colecao/${collection.slug}` } : null} />
      <div className="shelf" data-art={banner ? '' : undefined}>
        {banner && <Art banner={banner} store={store} sizes="(min-width: 1000px) 260px, 1px" className="shelf-art" />}
        <Products products={products} options={cardOptions(model)} columns={banner ? Math.max(3, columns - 1) : columns} layout={settings.layout} />
      </div>
    </Section>
  )
}
