import type { Banner } from '@yampi/store-components/lib/home'
import { fill } from '@yampi/store-components/lib/labels'
import { useId, type CSSProperties } from 'react'
import { Art, exampleBanner, type Props } from '../../src/shared'

const LABELS = { region: 'Destaques', slide: 'Ir para o banner {index} de {total}' }

export default function Hero({ settings, store, preview }: Props) {
  const id = useId()
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1)]
  const slides = banners.map((banner, index) => <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes="100vw" priority={index === 0} className="hero" />)
  if (slides.length < 2) return slides[0] ?? null

  return (
    // ponytail: sem troca automática (o `slider_delay` do editor), que pede JavaScript; cada marcador é um link para a arte dele.
    <div className="hero-carousel" style={{ '--slides': banners.length } as CSSProperties}>
      <div className="hero-slides" role="region" aria-label={LABELS.region} tabIndex={0}>
        {banners.map((banner, index) => (
          <div key={banner.id} id={`${id}-${index}`}>
            {slides[index]}
          </div>
        ))}
      </div>
      <nav className="hero-nav" aria-label={LABELS.region}>
        {banners.map((banner, index) => (
          <a key={banner.id} href={`#${id}-${index}`} aria-label={fill(LABELS.slide, { index: index + 1, total: banners.length })} />
        ))}
      </nav>
    </div>
  )
}
