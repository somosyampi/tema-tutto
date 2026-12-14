import type { CollectionValue } from '@useyampi/storefront-core/model'
import { cardOptions, ExampleCards, Products } from '../../src/card'
import { Countdown, deadline } from '../../src/countdown'
import { Icon } from '../../src/icons'
import { Hint, More, Section, type Props } from '../../src/shared'

export default function Deals({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = (collection?.products ?? []).slice(0, settings.limit ?? 10)
  const columns = Number(settings.columns) || 5
  if (!products.length && !preview) return null
  const timed = settings.mode === 'diaria' || (settings.mode === 'data' && settings.end)
  const broken = settings.mode === 'data' && settings.end && deadline('data', settings.end, 0) === null

  return (
    <Section name="deals" settings={settings} label={settings.title || 'Ofertas'} attrs={{ 'data-style': settings.style }}>
      <header className="deals-head">
        <div className="deals-title">
          <Icon name="bolt" />
          <div>
            {settings.title && <h2>{settings.title}</h2>}
            {settings.subtitle && <p>{settings.subtitle}</p>}
          </div>
        </div>
        {timed && <Countdown mode={settings.mode} end={settings.end} label={settings.timer_label} />}
        {collection && settings.link_label && <More label={settings.link_label} href={`/colecao/${collection.slug}`} />}
      </header>
      {products.length > 0 ? (
        <Products products={products} options={cardOptions(model)} columns={columns} layout={settings.layout} />
      ) : (
        <>
          <ExampleCards columns={columns} count={columns} />
          <Hint>Escolha a coleção com as ofertas.</Hint>
        </>
      )}
      {preview && broken && <Hint>A data do fim não foi entendida. Use o formato 2026-12-24 23:59 ou 24/12/2026 23:59.</Hint>}
    </Section>
  )
}
