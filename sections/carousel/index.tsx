import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Art, bannerSize, exampleBanner, Head, Section, type Props } from '../../src/shared'

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4, 5].map((id) => exampleBanner(-id, 600, 750))
  if (!banners.length) return null
  const perView = Number(settings.per_view) || 4
  const { width, height } = bannerSize(banners[0])

  return (
    <Section name="carousel" settings={settings} label={settings.title || 'Imagens'} style={{ '--per-view': perView, '--ratio': `${width} / ${height}` } as CSSProperties}>
      <Head title={settings.title} />
      <div className="rail">
        <ul className="slides">
          {banners.map((banner) => (
            <li key={banner.id}>
              <Art banner={banner} store={store} sizes={`(min-width: 1000px) ${Math.round(100 / perView)}vw, 70vw`} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
