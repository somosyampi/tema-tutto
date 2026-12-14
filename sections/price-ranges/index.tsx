import type { CollectionValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { Head, Hint, Section, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

function Label({ text }: { text: string }) {
  const found = text.match(/^(.*?)(R\$\s?[\d.,]+)(.*)$/)
  if (!found) return <b className="range-value">{text}</b>
  return (
    <>
      {found[1].trim() && <small>{found[1].trim()}</small>}
      <b className="range-value">{found[2]}</b>
      {found[3].trim() && <small>{found[3].trim()}</small>}
    </>
  )
}

export default function PriceRanges({ settings, preview }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.label && (item.collection || preview))
  if (!items.length) return null
  const photos = settings.style === 'fotos'

  return (
    <Section name="price-ranges" settings={settings} label={settings.title || 'Faixas de preço'} style={{ '--range-tint': settings.tint ?? undefined } as CSSProperties}>
      <Head title={settings.title} subtitle={settings.subtitle} />
      <ul className="ranges" data-style={settings.style}>
        {items.map((item, index) => {
          const collection = item.collection as CollectionValue | null
          const body = (
            <>
              <span className="range-label">
                <Label text={item.label} />
              </span>
              {item.caption && <span className="range-caption">{item.caption}</span>}
              {photos && collection && (
                <span className="range-photos">
                  {collection.products.slice(0, 3).map(
                    (product) => product.images.data[0] && <Image key={product.id} src={product.images.data[0].url} alt="" width={96} height={96} sizes="96px" />,
                  )}
                </span>
              )}
              <span className="range-go">
                Ver produtos
                <Icon name="arrow" />
              </span>
            </>
          )
          return <li key={index}>{collection ? <Link href={`/colecao/${collection.slug}`}>{body}</Link> : <span className="range-empty">{body}</span>}</li>
        })}
      </ul>
      {preview && items.some((item) => !item.collection) && <Hint>Escolha uma coleção para cada faixa: a faixa sem coleção não aparece na loja.</Hint>}
    </Section>
  )
}
