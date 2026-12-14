import { Reviews } from '@useyampi/store-components/reviews'
import { Hint, type Props } from '../../src/shared'

export default function KitReviews({ settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  const { rated } = model.product
  if (!rated?.ratings.total) return preview && <Hint>Este produto ainda não tem avaliações. A seção aparece quando ele tiver.</Hint>

  return (
    <div className="pdp-more feedback">
      <Reviews {...rated} visible={settings.visible} labels={settings.title ? { title: settings.title } : undefined} />
    </div>
  )
}
