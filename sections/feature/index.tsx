import { Price } from '@yampi/store-components/price'
import type { CardProduct } from '@yampi/store-components/lib/types'
import { exampleBanner, Photo, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Feature({ settings, preview }: Props) {
  const banner = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)

  return (
    <section className={settings.flip ? 'feature feature-flip' : 'feature'}>
      {banner && (
        <div className="feature-media">
          <Photo banner={banner} sizes="(min-width: 900px) 42vw, 100vw" />
        </div>
      )}
      <div className="feature-text">
        <p className="eyebrow">Em destaque</p>
        <h2>{settings.title ?? ''}</h2>
        <p>{settings.text ?? ''}</p>
        <ul className="picks">
          {(settings.products as CardProduct[]).map(({ name, slug, images, prices }) => (
            <li key={slug}>
              <Link href={`/produto/${slug}`}>
                <span className="pick-media">{images.data[0]?.url && <Image src={images.data[0].url} alt="" fill sizes="72px" />}</span>
                <span className="pick-name">{name}</span>
              </Link>
              <Price prices={prices.data} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
