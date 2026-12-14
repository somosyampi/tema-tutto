import type { CardProduct } from '@useyampi/store-components/lib/types'
import { cardOptions, ExampleCards, Products } from '../../src/card'
import { Head, Hint, route, Section, type Props } from '../../src/shared'

export default function Featured({ settings, store, model, preview }: Props) {
  const products = settings.products as CardProduct[]
  const columns = Number(settings.columns) || 5
  const link = settings.link_label && settings.link ? { label: settings.link_label as string, href: route(settings.link, store) } : null

  if (!products.length)
    return (
      preview && (
        <Section name="featured" settings={settings}>
          <Head title={settings.title} subtitle={settings.subtitle} />
          <ExampleCards columns={columns} count={columns} />
          <Hint>Escolha os produtos em destaque.</Hint>
        </Section>
      )
    )

  return (
    <Section name="featured" settings={settings} label={settings.title || 'Destaques'} attrs={{ 'data-layout': settings.layout }}>
      <Head title={settings.title} subtitle={settings.subtitle} link={link} />
      <Products products={products} options={cardOptions(model)} columns={columns} layout={settings.layout === 'carrossel' ? 'carrossel' : 'grade'} />
    </Section>
  )
}
