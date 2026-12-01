import type { Banner } from '@yampi/store-components/lib/home'
import { toRoute } from '@yampi/store-components/lib/routes'
import type { SectionProps } from '@yampi/storefront-core/sections'
import type { ReactNode } from 'react'
import Image, { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const CARD_SIZES = '(min-width: 1100px) 230px, (min-width: 700px) 24vw, 36vw'
export const CARD_LABELS = { add: 'Adicionar {name} à sacola' }

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

export function Hint({ children }: { children: ReactNode }) {
  return <p className="placeholder-hint">{children}</p>
}

export const lines = (text: string | null) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)
export const cta = (settings: Settings) => (settings.cta_label ? { label: settings.cta_label as string, link: (settings.cta_link as string | null) ?? '/' } : null)

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 560 }

const size = (banner: Banner, art: 'desktop' | 'mobile' = 'desktop', fallback = PORTRAIT) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

export function Art({ banner, storeUrl, sizes, priority = false, className }: { banner: Banner; storeUrl: string; sizes: string; priority?: boolean; className?: string }) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile') }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return banner.link ? <Link href={toRoute(banner.link, storeUrl)}>{picture}</Link> : picture
}

export function Photo({ banner, sizes }: { banner: Banner; sizes: string }) {
  return (
    <span className="frame">
      <Image src={banner.image_url} alt="" {...size(banner)} sizes={sizes} />
    </span>
  )
}
