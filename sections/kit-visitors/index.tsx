import { LandingVisitors } from '@yampi/store-components/landing-visitors'
import type { Props } from '../../src/shared'

export default function KitVisitors({ settings, model }: Props) {
  return model.page === 'landing' && <LandingVisitors settings={settings} />
}
