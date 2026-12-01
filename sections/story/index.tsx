import type { Banner } from '@yampi/store-components/lib/home'
import { toRoute } from '@yampi/store-components/lib/routes'
import { Prose } from '@yampi/store-components/prose'
import { RichText } from '@yampi/store-components/rich-text'
import { cta, exampleBanner, lines, Photo, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Story({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1)]
  const pair = banners.length > 1
  const action = cta(settings)

  return (
    <section className={settings.flip ? 'story story-flip' : 'story'}>
      <div className={pair ? 'story-media story-pair' : 'story-media'}>
        {banners.map((banner) => (
          <Photo key={banner.id} banner={banner} sizes={pair ? '(min-width: 900px) 25vw, 45vw' : '(min-width: 900px) 50vw, 100vw'} />
        ))}
      </div>
      <div className="story-text">
        <h2>
          {lines(settings.title).map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        {typeof settings.text === 'string' ? <Prose html={settings.text} /> : <RichText value={settings.text} />}
        {action && (
          <Link href={toRoute(action.link, store.base_url)} className="button button-ghost">
            {action.label}
          </Link>
        )}
      </div>
    </section>
  )
}
