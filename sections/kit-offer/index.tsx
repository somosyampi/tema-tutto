import { LandingOffer } from '@useyampi/store-components/landing-offer'
import type { Props } from '../../src/shared'
import { PHOTO_SIZES, LABELS } from '../product-main'

export default function KitOffer({ settings, store, model }: Props) {
  if (model.page !== 'landing') return null
  const { name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated } = model.product
  const gallery = model.settings.product_gallery === 'abaixo' ? 'abaixo' : 'lateral'

  return (
    <div className="pdp" data-gallery={gallery}>
      <LandingOffer
        settings={settings}
        product={{ name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated: rated && { ratings: rated.ratings } }}
        checkout={store.checkout}
        cashbacks={store.cashbacks}
        sizes={PHOTO_SIZES}
        thumb={{ width: 80, height: 80 }}
        labels={{ ...LABELS, addKit: 'Adicionar o kit à sacola' }}
      />
    </div>
  )
}
