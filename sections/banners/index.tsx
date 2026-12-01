import type { Banner } from '@yampi/store-components/lib/home'
import { Art, exampleBanner, type Props } from '../../src/shared'

export default function Banners({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1), exampleBanner(-2)]
  if (!banners.length) return null

  return (
    <section className="banners" data-count={banners.length} data-mosaic={(settings.mosaic && banners.length === 3) || undefined} data-flip={settings.flip || undefined}>
      {banners.map((banner) => (
        <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes="(min-width: 700px) 50vw, 100vw" />
      ))}
    </section>
  )
}
