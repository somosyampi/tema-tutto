import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, exampleBanner, Section, type Props } from '../../src/shared'

export default function Banners({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1, 640, 320), exampleBanner(-2, 640, 320)]
  if (!banners.length) return null

  return (
    <Section name="banners" settings={settings} panel={false} label="Banners" attrs={{ 'data-mobile': settings.mobile }}>
      <div className="banner-row" data-count={banners.length}>
        {banners.map((banner) => (
          <Art key={banner.id} banner={banner} store={store} sizes={`(min-width: 700px) ${Math.round(100 / banners.length)}vw, 86vw`} />
        ))}
      </div>
    </Section>
  )
}
