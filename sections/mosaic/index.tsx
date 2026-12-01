import type { Banner } from '@yampi/store-components/lib/home'
import { Art, exampleBanner, Head, Section, type Props } from '../../src/shared'

const NEEDS: Record<string, number[]> = { destaque: [3, 5], quadrado: [4], colunas: [3] }

export default function Mosaic({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3].map((id) => exampleBanner(-id, 600, 600))
  if (!banners.length) return null
  // Com outro número de artes, a composição deixaria um espaço vazio: elas ficam lado a lado.
  const layout = NEEDS[settings.layout]?.includes(banners.length) ? settings.layout : 'linha'
  const big = layout === 'destaque' || layout === 'quadrado'

  return (
    <Section name="mosaic" settings={settings} panel={false} label={settings.title || 'Campanhas'}>
      <Head title={settings.title} />
      <div className="mosaic" data-layout={layout} data-count={banners.length} data-flip={(layout === 'destaque' && settings.flip) || undefined}>
        {banners.map((banner, index) => (
          <Art key={banner.id} banner={banner} store={store} sizes={big && index === 0 ? '(min-width: 700px) 50vw, 100vw' : '(min-width: 700px) 25vw, 50vw'} />
        ))}
      </div>
    </Section>
  )
}
