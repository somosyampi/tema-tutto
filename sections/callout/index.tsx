import { toRoute } from '@yampi/store-components/lib/routes'
import { Prose } from '@yampi/store-components/prose'
import { RichText } from '@yampi/store-components/rich-text'
import type { CSSProperties } from 'react'
import { cta, lines, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

type Body = { title: string[]; settings: Settings; action: { label: string; link: string } | null; button: string | null; storeUrl: string }

export function Callout({ title, settings, action, button, storeUrl }: Body) {
  const colors = { '--callout-background': settings.background_color ?? undefined, '--callout-text': settings.text_color ?? undefined, '--callout-button': button ?? undefined } as CSSProperties

  return (
    <section className="callout" data-align={settings.align} data-narrow={settings.narrow || undefined} style={colors}>
      {title.length > 0 && (
        <h2>
          {title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
      )}
      {typeof settings.text === 'string' ? <Prose html={settings.text} /> : <RichText value={settings.text} />}
      {action && (
        <Link href={toRoute(action.link, storeUrl)} className="button button-ghost">
          {action.label || 'Clique para conferir'}
        </Link>
      )}
    </section>
  )
}

export default function CalloutSection({ settings, store }: Props) {
  return <Callout title={lines(settings.title)} settings={settings} action={cta(settings)} button={settings.button_color} storeUrl={store.base_url} />
}
