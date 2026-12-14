import { LandingFaq } from '@useyampi/store-components/landing-faq'
import { Hint, type Props, type Settings } from '../../src/shared'

export default function KitFaq({ settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  if (!settings.items?.some((item: Settings) => item.question)) return preview && <Hint>Escreva as perguntas e as respostas nos campos da seção.</Hint>

  return <LandingFaq settings={settings} />
}
