import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Art, bannerSize, exampleBanner, type Props } from '../../src/shared'

const WIDE = { width: 1440, height: 560 }

export default function Hero({ id, settings, store, model, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1)]
  if (!banners.length) return null
  const side: Banner[] = settings.layout !== 'destaques' ? [] : settings.side.length || !preview ? settings.side : [exampleBanner(-2, 600, 600), exampleBanner(-3, 600, 600)]
  const layout = settings.layout === 'destaques' && !side.length ? 'contido' : settings.layout
  const desktop = bannerSize(banners[0], 'desktop', WIDE)
  const mobile = banners[0].mobile_image_url ? bannerSize(banners[0], 'mobile') : desktop
  const sizes = layout === 'ponta' ? '100vw' : layout === 'destaques' ? '(min-width: 1000px) 64vw, 100vw' : '(min-width: 1360px) 1320px, 100vw'
  const under = layout === 'ponta' && model.sections[0]?.id === id

  return (
    <section className="s s-hero" data-layout={layout} data-under={under || undefined} aria-label="Destaques">
      <div className="hero-main" style={{ '--ratio': `${desktop.width} / ${desktop.height}`, '--ratio-m': `${mobile.width} / ${mobile.height}` } as CSSProperties}>
        <ul className="hero-slides">
          {banners.map((banner, index) => (
            <li key={banner.id} id={`${id}-${index}`}>
              <Art banner={banner} store={store} sizes={sizes} priority={index === 0} />
            </li>
          ))}
        </ul>
        {banners.length > 1 && (
          <nav className="hero-dots" aria-label="Banners">
            {banners.map((banner, index) => (
              <a key={banner.id} href={`#${id}-${index}`} aria-label={`Banner ${index + 1} de ${banners.length}`} />
            ))}
          </nav>
        )}
      </div>
      {side.length > 0 && (
        <div className="hero-side">
          {side.map((banner) => (
            <Art key={banner.id} banner={banner} store={store} sizes="(min-width: 1000px) 30vw, 50vw" />
          ))}
        </div>
      )}
    </section>
  )
}
