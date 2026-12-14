import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Store } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { Icon } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number, width = 1440, height = 560): Banner => ({
  id,
  name: '',
  link: null,
  image_url: EXAMPLE_IMAGE,
  mobile_image_url: null,
  dimensions: { desktop: { width: String(width), height: String(height) }, mobile: { width: '0', height: '0' } },
})

export const route = (link: string, store: Store) => toRoute(link, store.base_url)

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export function payment({ payment_methods }: Store) {
  const card = payment_methods.find((method) => method.type === 'credit_card')?.installments as { interest_free?: number; min_value?: number | string } | null | undefined
  return {
    pix: payment_methods.find((method) => method.type === 'pix')?.discount_percent ?? 0,
    parcels: card?.interest_free ?? 0,
    minParcel: Number(card?.min_value) || 0,
  }
}

export function withPayment(text: string | null | undefined, store: Store) {
  if (!text) return null
  const { pix, parcels } = payment(store)
  const values: Record<string, number> = { parcelas: parcels > 1 ? parcels : 0, pix }
  let missing = false
  const filled = text.replace(/\{(parcelas|pix)\}/g, (_, key: string) => {
    if (!values[key]) missing = true
    return String(values[key])
  })
  return missing ? null : filled
}

type SectionAttrs = { name: string; settings: Settings; children: ReactNode; panel?: boolean; label?: string; style?: CSSProperties; attrs?: Record<string, string | boolean | undefined> }

export function Section({ name, settings, children, panel = true, label, style, attrs }: SectionAttrs) {
  const tone = settings.background || settings.text_color
  const colors = { '--s-bg': settings.background ?? undefined, '--s-text': settings.text_color ?? undefined, ...style } as CSSProperties

  return (
    <section className={`s s-${name}`} data-panel={panel || undefined} data-tone={tone ? '' : undefined} data-pad={settings.padding ?? undefined} aria-label={label} style={colors} {...attrs}>
      {children}
    </section>
  )
}

type HeadProps = { title?: string | null; subtitle?: string | null; link?: { label: string; href: string } | null; children?: ReactNode }

export function Head({ title, subtitle, link, children }: HeadProps) {
  if (!title && !subtitle && !link && !children) return null

  return (
    <header className="head">
      <div className="head-text">
        {title && <h2>{title}</h2>}
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
      {link && <More {...link} />}
    </header>
  )
}

export function More({ label, href }: { label: string; href: string }) {
  return (
    <Link href={href} className="more">
      {label}
      <Icon name="right" />
    </Link>
  )
}

export const cta = (settings: Settings, store: Store) => (settings.cta_label ? { label: settings.cta_label as string, href: route((settings.cta_link as string | null) || '/', store) } : null)

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 560 }

export const bannerSize = (banner: Banner, art: 'desktop' | 'mobile' = 'desktop', fallback = PORTRAIT) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; store: Store; sizes: string; priority?: boolean; className?: string }

export function Art({ banner, store, sizes, priority = false, className }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...bannerSize(banner, 'desktop', WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...bannerSize(banner, 'mobile') }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return banner.link ? (
    <Link href={route(banner.link, store)} className="art">
      {picture}
    </Link>
  ) : (
    <span className="art">{picture}</span>
  )
}
