import { Video } from '@yampi/store-components/video'
import { EXAMPLE_IMAGE, Hint, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url)
    return (
      preview && (
        <section className="section video-section">
          {settings.title && <h2>{settings.title}</h2>}
          <div className="video-example">
            <img src={EXAMPLE_IMAGE} alt="" />
          </div>
          <Hint>Cole o endereço de um vídeo do YouTube ou do Vimeo no campo da seção.</Hint>
        </section>
      )
    )

  return (
    <section className="section video-section">
      {settings.title && <h2>{settings.title}</h2>}
      <Video url={settings.url} title={settings.title ?? ''} />
    </section>
  )
}
