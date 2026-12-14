import { Questions } from '@useyampi/store-components/questions'
import { Reviews } from '@useyampi/store-components/reviews'
import { Hint, type Props } from '../../src/shared'

export default function ProductFeedback({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { rated, questions } = model.product
  const reviewed = rated && rated.ratings.total > 0
  if (!reviewed && !questions.length) return preview && <Hint>Este produto ainda não tem avaliações nem dúvidas. A seção aparece quando ele tiver.</Hint>

  return (
    <div className="pdp-more feedback">
      {reviewed && <Reviews {...rated} visible={settings.visible} />}
      {questions.length > 0 && <Questions questions={questions} />}
    </div>
  )
}
