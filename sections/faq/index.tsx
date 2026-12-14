import { RichText } from '@useyampi/store-components/rich-text'
import { Section, type Props, type Settings } from '../../src/shared'

export default function Faq({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <Section name="faq" settings={settings} label={settings.title || 'Perguntas frequentes'} attrs={{ 'data-layout': settings.layout }}>
      <div className="faq">
        {settings.title && <h2>{settings.title}</h2>}
        <div className="faq-list">
          {items.map((item, index) => (
            <details key={index}>
              <summary>{item.question}</summary>
              {item.answer?.length > 0 && <RichText value={item.answer} />}
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
