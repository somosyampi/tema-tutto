import { LandingGuarantees } from '@useyampi/store-components/landing-guarantees'
import { Icon } from '../../src/icons'
import type { Props } from '../../src/shared'

const ICON_NAMES: Record<string, string> = { return: 'refresh', chat: 'headset' }

export default function KitGuarantees({ settings, model }: Props) {
  return model.page === 'landing' && <LandingGuarantees settings={settings} icon={(name) => <Icon name={ICON_NAMES[name] ?? name} />} />
}
