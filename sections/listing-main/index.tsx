import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function ListingMain({ settings, model }: Props) {
  if (model.page !== 'listing') return null

  return (
    <ListingView
      listing={model.listing}
      model={model}
      settings={settings}
      title={model.listing.title}
      crumbs={settings.show_breadcrumbs}
      empty={
        <>
          <p>Nenhum produto por aqui ainda.</p>
          <Link href="/" className="button">
            Ver outros departamentos
          </Link>
        </>
      }
    />
  )
}
