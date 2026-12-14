import { youtubeId } from '@useyampi/store-components/lib/format'
import { Video as Player } from '@useyampi/store-components/video'
import { Hint, Section, type Props } from '../../src/shared'

export default function Video({ settings, preview }: Props) {
  if (!settings.url || !youtubeId(settings.url)) return preview && <Hint>Cole o endereço de um vídeo do YouTube.</Hint>

  return (
    <Section name="video" settings={settings} label={settings.title || 'Vídeo'} attrs={{ 'data-layout': settings.layout }}>
      <div className="watch">
        {(settings.title || settings.text) && (
          <div className="watch-text">
            {settings.title && <h2>{settings.title}</h2>}
            {settings.text && <p>{settings.text}</p>}
          </div>
        )}
        <Player url={settings.url} title={settings.title || 'Vídeo'} sizes="(min-width: 900px) 60vw, 100vw" />
      </div>
    </Section>
  )
}
