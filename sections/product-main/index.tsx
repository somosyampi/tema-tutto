import { Crumbs } from '@yampi/store-components/crumbs'
import { JsonLd } from '@yampi/store-components/json-ld'
import { KitOffer } from '@yampi/store-components/kit'
import { plain } from '@yampi/store-components/lib/format'
import { productSchema } from '@yampi/store-components/lib/schema'
import { ProductView } from '@yampi/store-components/product-view'
import { Prose } from '@yampi/store-components/prose'
import { SpendTiers } from '@yampi/store-components/spend-tiers'
import { Video } from '@yampi/store-components/video'
import type { ReactNode } from 'react'
import { Icon } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export const PHOTO_SIZES = '(min-width: 1000px) 44vw, 92vw'
const GRID_SIZES = '(min-width: 1000px) 26vw, 84vw'
export const LABELS = {
  installments: 'ou {text}',
  allInstallments: 'Ver todas as parcelas',
  pix: 'no Pix',
  saving: 'Você economiza {value}',
  off: '{percent}% off',
  quantity: 'Quantidade',
  choose: 'Escolha: {name}',
  unavailable: 'Indisponível',
}

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

function specRows(html: string) {
  if (/<table/i.test(html)) return null
  const lines = html
    .split(/<br\s*\/?>|<\/p>|<\/li>|<\/div>|\n/i)
    .map(plain)
    .filter(Boolean)
  const rows = lines.flatMap((line) => {
    const found = line.match(/^([^:]{1,48}):\s*(.+)$/)
    return found ? [[found[1].trim(), found[2].trim()]] : []
  })
  return rows.length >= 2 && rows.length >= lines.length * 0.6 ? rows : null
}

function Spec({ html }: { html: string }) {
  const rows = specRows(html)
  if (!rows) return <Prose html={html} />

  return (
    <table className="spec">
      <tbody>
        {rows.map(([key, value], index) => (
          <tr key={index}>
            <th scope="row">{key}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const gallery = (model.settings.product_gallery as string) ?? 'lateral'
  const grid = gallery === 'grade'
  const trust = (settings.trust as Settings[]).filter((item) => item.text)
  const specs = settings.show_specifications && product.specifications ? product.specifications : null
  const parts = [
    product.description && { id: 'descricao', title: 'Descrição', body: <Prose html={product.description} /> },
    specs && { id: 'ficha', title: settings.specifications_title || 'Ficha técnica', body: <Spec html={specs} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: 'Entrega e trocas',
      body: (
        <div className="prose">
          <p>O frete e o prazo de entrega são calculados no carrinho e no checkout, a partir do seu CEP.</p>
          <p>Você tem até 7 dias depois do recebimento para desistir da compra.</p>
          {store.pages.length > 0 && (
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  ].filter(Boolean) as { id: string; title: string; body: ReactNode }[]

  const { price, price_sale, has_promotion } = product.prices
  const off = has_promotion && price_sale > price ? Math.round((1 - price / price_sale) * 100) : 0
  const sale = off >= 1 ? [{ id: -1, name: `${off}% OFF`, background_color: model.settings.color_sale as string, text_color: model.settings.color_sale_text as string }] : []

  const view = (
    <ProductView
      name={product.name}
      brand={settings.show_brand ? product.brand : undefined}
      // ponytail: na grade, as fotos saem do servidor e não trocam com a variação escolhida; para trocar, uma ilha com a grade.
      images={grid ? [] : product.images}
      prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
      variations={product.variations}
      skus={grid ? product.skus.map((sku) => ({ ...sku, images: { data: [] } })) : product.skus}
      tiers={settings.show_tiers ? product.tiers : []}
      flags={[...sale, ...(product.flags ?? [])]}
      ratings={settings.show_ratings ? product.rated?.ratings : undefined}
      warranty={settings.show_warranty ? product.warranty : undefined}
      installments={settings.show_installments ? product.installments : undefined}
      cashbacks={settings.show_cashback ? store.cashbacks : []}
      cashbackFormat={settings.cashback_format}
      cashbackThreshold={settings.cashback_threshold}
      cashbackFrom={settings.cashback_from}
      lowStock={settings.low_stock}
      groups={product.groups}
      sizes={PHOTO_SIZES}
      thumb={{ width: 80, height: 80 }}
      labels={{
        ...LABELS,
        add: settings.add_label || 'Comprar',
        ...(settings.tiers_title && { tiers: settings.tiers_title }),
        ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
        ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
      }}
    >
      {trust.length > 0 && (
        <ul className="trust">
          {trust.map((item, index) => (
            <li key={index}>
              <Icon name={item.icon ?? 'shield'} />
              {item.text}
            </li>
          ))}
        </ul>
      )}
      {settings.show_spend && product.spend && (
        <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />
      )}
      {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={{ add: 'Adicionar o kit à sacola', ...(settings.kits_title && { eyebrow: settings.kits_title }) }} />)}
      {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
    </ProductView>
  )

  return (
    <div className="pdp" data-gallery={gallery} data-tiers={settings.tiers_style} data-kits={settings.kits_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      {grid ? (
        <div className="pdp-split">
          <ul className="pdp-grid" aria-label={`Fotos de ${product.name}`} data-count={product.images.length}>
            {product.images.map((image, index) => (
              <li key={image.url}>
                <Image src={image.url} alt={index === 0 ? product.name : ''} fill sizes={GRID_SIZES} loading={index < 2 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : undefined} />
              </li>
            ))}
          </ul>
          {view}
        </div>
      ) : (
        view
      )}

      {parts.length > 0 &&
        (model.settings.product_details === 'sanfona' ? (
          <div className="pdp-folds">
            {parts.map((part, index) => (
              <details key={part.id} className="fold" open={index === 0}>
                <summary>
                  {part.title}
                  <Icon name="down" />
                </summary>
                {part.body}
              </details>
            ))}
          </div>
        ) : (
          <div className="pdp-tabs">
            <div className="tab-list" role="radiogroup" aria-label="Sobre o produto">
              {parts.map((part, index) => (
                <label key={part.id}>
                  <input type="radio" name="sobre" defaultChecked={index === 0} />
                  <span>{part.title}</span>
                </label>
              ))}
            </div>
            {parts.map((part) => (
              <section key={part.id} className="tab-panel" aria-label={part.title}>
                {part.body}
              </section>
            ))}
          </div>
        ))}
    </div>
  )
}
