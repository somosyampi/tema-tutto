import { quickBuySku } from '@yampi/store-components/lib/cart'
import { brl } from '@yampi/store-components/lib/format'
import type { CardProduct, Prices } from '@yampi/store-components/lib/types'
import { Price } from '@yampi/store-components/price'
import { QuickBuy } from '@yampi/store-components/quick-buy'
import { Rating } from '@yampi/store-components/rating'
import type { Model } from '@yampi/storefront-core/model'
import type { CSSProperties, ReactNode } from 'react'
import { Icon } from './icons'
import { EXAMPLE_IMAGE, payment } from './shared'
import Image, { getImageProps } from './shims/image'
import Link from './shims/link'

const QUICK_LABELS = { add: 'Adicionar {name} à sacola' }
const RATING_LABELS = { count_one: '({count})', count_other: '({count})' }
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

export type CardOptions = {
  quickBuy: boolean
  hover: boolean
  discount: boolean
  flags: boolean
  rating: boolean
  installments: boolean
  pix: boolean
  brand: boolean
  freeShipping: number
  parcels: number
  minParcel: number
}

export function cardOptions({ settings, store }: Model): CardOptions {
  const { parcels, minParcel } = payment(store)
  return {
    quickBuy: settings.quick_buy !== false,
    hover: settings.card_hover !== false,
    discount: settings.card_discount !== false,
    flags: settings.card_flags !== false,
    rating: settings.card_rating !== false,
    installments: settings.card_installments !== false,
    pix: settings.card_pix !== false,
    brand: settings.card_brand === true,
    freeShipping: Number(settings.free_shipping) || 0,
    parcels,
    minParcel,
  }
}

// A busca não traz o texto das parcelas: aí ele sai da regra de parcelamento da loja.
function installments(prices: Prices, { parcels, minParcel }: CardOptions) {
  const text = prices.installments?.data?.text
  if (text) return text
  const count = Math.min(parcels, minParcel > 0 ? Math.floor(prices.price / minParcel) : parcels)
  return count > 1 ? `${count}x de ${brl(prices.price / count)} sem juros` : null
}

// <source> com media: no celular, sem hover, a segunda foto nem é baixada.
function Alternate({ src, sizes }: { src: string; sizes: string }) {
  const { props } = getImageProps({ src, alt: '', sizes, fill: true })

  return (
    <picture className="card-alt">
      <source media="(hover: hover) and (pointer: fine)" srcSet={props.srcSet ?? props.src} sizes={props.sizes} />
      <img src={BLANK} alt="" loading="lazy" decoding="async" />
    </picture>
  )
}

type CardProps = { product: CardProduct; options: CardOptions; sizes: string; eager?: boolean; priority?: boolean; rank?: number }

export function Card({ product, options, sizes, eager = false, priority = false, rank }: CardProps) {
  const prices = product.prices.data
  const [first, second] = product.images.data
  const off = prices.has_promotion && prices.price_sale > prices.price ? Math.round((1 - prices.price / prices.price_sale) * 100) : 0
  const pix = options.pix && prices.pix && prices.pix.discount_percent > 0 && prices.pix.price < prices.price ? prices.pix.price : null
  const parcels = options.installments ? installments(prices, options) : null
  const free = options.freeShipping > 0 && prices.price >= options.freeShipping
  const quick = options.quickBuy ? quickBuySku(product) : null
  const flags = options.flags ? (product.flags?.data ?? []) : []
  const brand = options.brand ? (product as { brand?: { data?: { name?: string } | null } }).brand?.data?.name : null
  const tags = (options.discount && off >= 1) || flags.length > 0

  return (
    <li className="card">
      <div className="card-media">
        {first ? <Image src={first.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} /> : <img className="example" src={EXAMPLE_IMAGE} alt="" />}
        {options.hover && second && <Alternate src={second.url} sizes={sizes} />}
        {rank !== undefined && <span className="card-rank">{rank}</span>}
        {tags && (
          <p className="card-tags">
            {options.discount && off >= 1 && <span className="tag-off">−{off}%</span>}
            {flags.map((flag) => (
              <span key={flag.id} className="flag" style={{ '--flag-color': flag.text_color ?? undefined, '--flag-background': flag.background_color ?? undefined } as CSSProperties}>
                {flag.name}{' '}
              </span>
            ))}
          </p>
        )}
      </div>
      <div className="card-body">
        {brand && <p className="card-brand">{brand}</p>}
        <h3 className="card-name">
          <Link href={`/produto/${product.slug}`}>{product.name}</Link>
        </h3>
        {options.rating && product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} labels={RATING_LABELS} /> : null}
        <div className="card-price">
          <Price prices={prices} />
          {pix !== null && (
            <p className="card-pix">
              <strong>{brl(pix)}</strong> no Pix
            </p>
          )}
          {parcels && <p className="card-parcels">{parcels}</p>}
        </div>
        {free && (
          <p className="card-free">
            <Icon name="truck" />
            Frete grátis
          </p>
        )}
      </div>
      {quick && <QuickBuy skuId={quick} name={product.name} labels={QUICK_LABELS} />}
    </li>
  )
}

export const cardSizes = (columns: number, rail = false) =>
  `(min-width: 1360px) ${Math.round(1320 / columns)}px, (min-width: 1000px) ${Math.round(96 / columns)}vw, (min-width: 700px) ${rail ? 30 : 32}vw, ${rail ? 44 : 48}vw`

type ProductsProps = { products: CardProduct[]; options: CardOptions; columns?: number; layout?: string; eager?: number; ranked?: boolean; label?: string }

export function Products({ products, options, columns = 5, layout = 'grade', eager = 0, ranked = false, label }: ProductsProps) {
  const rail = layout === 'carrossel'
  const sizes = cardSizes(columns, rail)
  const list = (
    <ul className="products" data-rail={rail || undefined} style={{ '--cols': columns } as CSSProperties} aria-label={label}>
      {products.map((product, index) => (
        <Card key={product.id} product={product} options={options} sizes={sizes} eager={index < eager} priority={index < Math.min(eager, 2)} rank={ranked ? index + 1 : undefined} />
      ))}
    </ul>
  )

  return rail ? <Rail>{list}</Rail> : list
}

export function Rail({ children }: { children: ReactNode }) {
  return <div className="rail">{children}</div>
}

export function ExampleCards({ count = 5, columns = 5 }: { count?: number; columns?: number }) {
  return (
    <ul className="products" style={{ '--cols': columns } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <div className="card-media">
            <img className="example" src={EXAMPLE_IMAGE} alt="" />
          </div>
          <div className="card-body">
            <p className="card-name">Produto da coleção</p>
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
