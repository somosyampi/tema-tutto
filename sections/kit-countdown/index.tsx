import { LandingCountdown } from '@yampi/store-components/landing-countdown'
import type { Props } from '../../src/shared'

export default function KitCountdown({ settings, model }: Props) {
  return model.page === 'landing' && <LandingCountdown settings={settings} />
}
