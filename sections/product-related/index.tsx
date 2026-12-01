import { cardOptions, Products } from '../../src/card'
import { Head, Hint, Section, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const products = model.product.similars
  if (!products.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <Section name="related" settings={settings} label={settings.title || 'Produtos relacionados'}>
      <Head title={settings.title} />
      <Products products={products} options={cardOptions(model)} columns={5} layout={settings.layout} />
    </Section>
  )
}
