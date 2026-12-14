import type { Banner } from '@useyampi/store-components/lib/home'
import { RichText } from '@useyampi/store-components/rich-text'
import { Art, cta, exampleBanner, Section, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function ImageText({ settings, store, preview }: Props) {
  const banner: Banner | undefined = (settings.banner as Banner[])[0] ?? (preview ? exampleBanner(-1, 800, 600) : undefined)
  const action = cta(settings, store)
  if (!banner && !settings.title) return null

  return (
    <Section name="image-text" settings={settings} label={settings.title || undefined} attrs={{ 'data-layout': settings.layout, 'data-flip': settings.flip || undefined }}>
      <div className="split">
        {banner && <Art banner={banner} store={store} sizes="(min-width: 900px) 50vw, 100vw" className="split-art" />}
        <div className="split-text">
          {settings.kicker && <p className="kicker">{settings.kicker}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.text?.length > 0 && <RichText value={settings.text} />}
          {action && (
            <Link href={action.href} className="button">
              {action.label}
            </Link>
          )}
        </div>
      </div>
    </Section>
  )
}
