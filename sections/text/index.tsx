import type { Props } from '../../src/shared'
import { Callout } from '../callout'

export default function Text({ settings, store }: Props) {
  return <Callout title={[]} settings={settings} action={null} button={null} storeUrl={store.base_url} />
}
