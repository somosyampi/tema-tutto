import { RichText } from '@yampi/store-components/rich-text'
import type { CSSProperties } from 'react'
import { ICONS } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'

export default function Perks({ settings }: Props) {
  if (!settings.items.length) return false

  return (
    <ul className="perks" style={{ '--perk-icon': settings.icon_color ?? undefined, '--perk-text': settings.text_color ?? undefined } as CSSProperties}>
      {settings.items.map((item: Settings, index: number) => {
        const shape = ICONS[item.icon ?? '']

        return (
          <li key={index}>
            {shape && (
              <svg className="perk-icon" viewBox={shape.viewBox} fill="currentColor" aria-hidden="true">
                {shape.paths.map(({ d, evenodd }) => (
                  <path key={d} d={d} fillRule={evenodd ? 'evenodd' : undefined} clipRule={evenodd ? 'evenodd' : undefined} />
                ))}
              </svg>
            )}
            {typeof item.text === 'string' ? (
              <span dangerouslySetInnerHTML={{ __html: item.text }} />
            ) : (
              <span>
                <RichText value={item.text} inline />
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
