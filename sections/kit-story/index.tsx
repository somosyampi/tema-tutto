import { LandingStory } from '@useyampi/store-components/landing-story'
import { Hint, type Props } from '../../src/shared'

export default function KitStory({ id, settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  if (!settings.image && !settings.title && !settings.text?.length) return preview && <Hint>Escolha uma imagem ou escreva um título e um texto nos campos da seção.</Hint>

  return <LandingStory settings={settings} priority={model.sections[0]?.id === id} />
}
