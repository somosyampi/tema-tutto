import { RichText } from '@useyampi/store-components/rich-text'
import { Section, type Props } from '../../src/shared'

export default function Text({ settings }: Props) {
  if (!settings.title && !settings.text?.length) return null

  return (
    <Section name="text" settings={settings} label={settings.title || undefined} attrs={{ 'data-align': settings.align, 'data-width': settings.width }}>
      <div className="text">
        {settings.title && <h2>{settings.title}</h2>}
        {settings.text?.length > 0 && <RichText value={settings.text} />}
      </div>
    </Section>
  )
}
