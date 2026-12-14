import { Combos } from '@useyampi/store-components/combos'
import { Hint, type Props } from '../../src/shared'

export default function KitCombos({ settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  if (!model.product.combos.length) return preview && <Hint>Este produto não tem compre junto. A seção aparece quando ele tiver.</Hint>

  return (
    <div className="pdp-more">
      <Combos combos={model.product.combos} labels={settings.title ? { title: settings.title } : undefined} />
    </div>
  )
}
