import type { CollectionValue } from '@useyampi/storefront-core/model'
import { cardOptions, ExampleCards, Products } from '../../src/card'
import { Head, Hint, Section, type Props } from '../../src/shared'

export default function Ranking({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = (collection?.products ?? []).slice(0, settings.limit ?? 10)

  if (!collection || !products.length)
    return (
      preview && (
        <Section name="ranking" settings={settings}>
          <Head title={settings.title} subtitle={settings.subtitle} />
          <ExampleCards />
          <Hint>Escolha a coleção com os mais vendidos, na ordem do ranking.</Hint>
        </Section>
      )
    )

  return (
    <Section name="ranking" settings={settings} label={settings.title || 'Mais vendidos'} attrs={{ 'data-layout': settings.layout }}>
      <Head title={settings.title} subtitle={settings.subtitle} link={settings.link_label ? { label: settings.link_label, href: `/colecao/${collection.slug}` } : null} />
      <Products products={products} options={cardOptions(model)} columns={settings.layout === 'lista' ? 2 : 5} layout={settings.layout === 'lista' ? 'grade' : 'carrossel'} ranked />
    </Section>
  )
}
