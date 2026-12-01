import { Icon } from '../../src/icons'
import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'

function Popular({ title, terms }: { title: string | null; terms: string[] }) {
  return (
    <nav className="popular" aria-label={title || 'Os mais buscados'}>
      {title && <p className="popular-title">{title}</p>}
      <div className="chips">
        {terms.map((term) => (
          <a key={term} href={`/busca?q=${encodeURIComponent(term)}`}>
            <Icon name="search" />
            {term}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default function SearchMain({ settings, model }: Props) {
  const term = model.page === 'listing' ? (model.listing.extra?.q ?? '') : ''
  const fill = (text: string | null) => (text ?? '').replaceAll('{busca}', () => term)
  const terms = model.page === 'search-empty' ? model.popular : model.page === 'listing' ? model.listing.popular : undefined
  const popular = settings.show_popular && terms?.length ? <Popular title={settings.popular_title} terms={terms} /> : null

  if (model.page === 'search-empty')
    return (
      <div className="listing">
        <header className="listing-head">
          <div className="listing-title">
            <h1>Busca</h1>
          </div>
        </header>
        <div className="empty">
          <Icon name="search" />
          <p>{settings.short_text}</p>
        </div>
        {popular}
      </div>
    )
  if (model.page !== 'listing') return null

  return (
    <ListingView
      listing={model.listing}
      model={model}
      settings={settings}
      title={fill(settings.title) || model.listing.title}
      crumbs={false}
      empty={
        <>
          <Icon name="search" />
          <p>{fill(settings.empty_text)}</p>
          {settings.empty_hint && <p className="note">{settings.empty_hint}</p>}
        </>
      }
      after={model.listing.products.length ? null : popular}
    />
  )
}
