import { ProductGrid } from '@yampi/store-components/product-card'
import type { CollectionValue } from '@yampi/storefront-core/model'
import { CARD_LABELS, CARD_SIZES, EXAMPLE_IMAGE, Hint, type Props } from '../../src/shared'

function Example({ title }: { title: string | null }) {
  return (
    <section className="section">
      <header className="section-head">
        <h2>{title || 'Vitrine de coleção'}</h2>
      </header>
      <ul className="grid">
        {[1, 2, 3, 4].map((id) => (
          <li key={id} className="card">
            <span className="card-media">
              <img className="example" src={EXAMPLE_IMAGE} alt="" />
            </span>
            <span className="card-name">Produto da coleção</span>
          </li>
        ))}
      </ul>
      <Hint>Escolha uma coleção para mostrar os produtos dela.</Hint>
    </section>
  )
}

export default function Shelf({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  if (!collection?.products.length) return preview && <Example title={settings.title} />

  return (
    <section className="section">
      <header className="section-head">
        <h2>{settings.title || collection.name}</h2>
        <a href={`/${collection.slug}/l`}>Ver a coleção</a>
      </header>
      <ProductGrid products={collection.products} sizes={CARD_SIZES} quickBuy={model.settings.quick_buy !== false} labels={CARD_LABELS} />
    </section>
  )
}
