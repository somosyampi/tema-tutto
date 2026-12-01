import { Crumbs } from '@yampi/store-components/crumbs'
import { prose } from '@yampi/store-components/lib/format'
import { listingHref, SORTS, toggleFilter, type ListingState, type Sort } from '@yampi/store-components/lib/routes'
import type { Category } from '@yampi/store-components/lib/types'
import type { ListingPage, Model } from '@yampi/storefront-core/model'
import type { CSSProperties, ReactNode } from 'react'
import { cardOptions, Products } from './card'
import { Icon } from './icons'
import type { Settings } from './shared'
import Link from './shims/link'

const SORT_KEYS: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const FILTERS = 'filtros'

const count = (total: number) => `${total.toLocaleString('pt-BR')} ${total === 1 ? 'produto' : 'produtos'}`

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((child) => `${category.slug}/${child.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

function pagesOf(page: number, pages: number) {
  const shown = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b)
  return shown.flatMap((n, index) => (index && n - shown[index - 1] > 1 ? [null, n] : [n]))
}

type Href = (next: ListingState) => string

function Filters({ listing, style, href }: { listing: ListingPage; style: string; href: Href }) {
  const { state, facets } = listing
  const selected = facets.flatMap((group) => group.options.filter((option) => state.filters?.[group.param]?.includes(option.value)).map((option) => ({ group, option })))

  return (
    <aside id={FILTERS} popover="auto" className="filters" aria-label="Filtros">
      <div className="filters-head">
        <h2>Filtrar</h2>
        <button className="icon-button" popoverTarget={FILTERS} popoverTargetAction="hide" aria-label="Fechar filtros">
          <Icon name="close" />
        </button>
      </div>
      {selected.length > 0 && (
        <ul className="filters-selected">
          {selected.map(({ group, option }) => (
            <li key={group.param + option.value}>
              <Link href={href(toggleFilter(state, group.param, option.value))} rel="nofollow" aria-label={`Remover filtro ${option.label}`}>
                {option.label}
                <Icon name="close" />
              </Link>
            </li>
          ))}
          <li>
            <Link href={href({ sort_by: state.sort_by, page: 1 })} rel="nofollow" className="filters-clear">
              Limpar filtros
            </Link>
          </li>
        </ul>
      )}
      <div className="filters-groups">
        {facets.map((group, index) => (
          <details key={group.param + group.label} className="filter" name={style === 'topo' ? FILTERS : undefined} open={style !== 'topo' && index < 5}>
            <summary>
              {group.label}
              <Icon name="down" />
            </summary>
            <ul>
              {group.options.map((option) => (
                <li key={option.value}>
                  <Link href={href(toggleFilter(state, group.param, option.value))} rel="nofollow" aria-current={state.filters?.[group.param]?.includes(option.value) ? 'true' : undefined}>
                    {option.color ? <span className="swatch" style={{ background: option.color }} /> : <span className="check" />}
                    {option.label}
                    {option.count !== undefined && <span className="filter-count">{option.count}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <button className="button filters-done" popoverTarget={FILTERS} popoverTargetAction="hide">
        Ver {count(listing.total)}
      </button>
    </aside>
  )
}

function Pagination({ state, pages, href }: { state: ListingState; pages: number; href: Href }) {
  return (
    <nav className="pagination" aria-label="Paginação">
      {state.page > 1 ? (
        <Link href={href({ ...state, page: state.page - 1 })} rel="prev" className="page-step">
          <Icon name="left" />
          Anterior
        </Link>
      ) : (
        <span />
      )}
      <ol>
        {pagesOf(state.page, pages).map((page, index) => (
          <li key={page ?? `gap-${index}`}>
            {page === null ? (
              <span className="page-gap">…</span>
            ) : (
              <Link href={href({ ...state, page })} aria-current={page === state.page ? 'page' : undefined} aria-label={`Página ${page}`}>
                {page}
              </Link>
            )}
          </li>
        ))}
      </ol>
      {state.page < pages ? (
        <Link href={href({ ...state, page: state.page + 1 })} rel="next" className="page-step">
          Próxima
          <Icon name="right" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}

type ViewProps = { listing: ListingPage; model: Model; settings: Settings; title: string; empty: ReactNode; crumbs?: boolean; after?: ReactNode }

export function ListingView({ listing, model, settings, title, empty, crumbs = true, after }: ViewProps) {
  const style = (model.settings.listing_filters as string) ?? 'lateral'
  const found = listing.context === 'category' ? findCategory(model.store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []
  const href: Href = (next) => listingHref(listing.base, next, listing.extra)
  const sorts: [Sort | undefined, string][] = [[undefined, 'Relevância'], ...SORT_KEYS.filter((sort) => settings[`sort_${sort}`] !== false).map((sort): [Sort, string] => [sort, SORTS[sort]])]
  const current = sorts.find(([sort]) => sort === listing.state.sort_by)?.[1] ?? 'Relevância'
  const filtering = Object.values(listing.state.filters ?? {}).flat().length
  const facets = listing.facets.length > 0
  const columns = Number(settings.columns) || 5

  return (
    <div className="listing" data-filters={facets ? style : undefined} style={{ '--cols': columns, '--cols-m': Number(settings.columns_mobile) || 2 } as CSSProperties}>
      <header className="listing-head">
        {crumbs && <Crumbs trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []} current={title} siteUrl={listing.siteUrl} />}
        <div className="listing-title">
          <h1>{title}</h1>
          {settings.show_count !== false && <p>{count(listing.total)}</p>}
        </div>
        {parent && siblings.length > 0 && (
          <nav className="chips" aria-label="Subcategorias">
            <Link href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
              Tudo em {parent.name}
            </Link>
            {siblings.map((child) => (
              <Link key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                {child.name}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <div className="listing-bar">
        {facets && (
          <button className="filters-open" popoverTarget={FILTERS}>
            <Icon name="menu" />
            Filtrar
            {filtering > 0 && <span className="count">{filtering}</span>}
          </button>
        )}
        {listing.products.length > 1 && (
          <details className="sort" name="ordenar">
            <summary>
              <span>Ordenar por:</span> <b>{current}</b>
              <Icon name="down" />
            </summary>
            <ul>
              {sorts.map(([sort, label]) => (
                <li key={label}>
                  <Link href={href({ ...listing.state, sort_by: sort, page: 1 })} aria-current={sort === listing.state.sort_by ? 'true' : undefined}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>

      <div className="listing-body">
        {facets && <Filters listing={listing} style={style} href={href} />}
        <div className="listing-results">
          {listing.products.length > 0 ? <Products products={listing.products} options={cardOptions(model)} columns={columns} eager={4} label={title} /> : <div className="empty">{empty}</div>}
          {listing.pages > 1 && <Pagination state={listing.state} pages={listing.pages} href={href} />}
        </div>
      </div>

      {after}
      {listing.description && listing.state.page === 1 && settings.show_description !== false && (
        <section className="prose listing-about" dangerouslySetInnerHTML={{ __html: prose(listing.description, 2) }} />
      )}
    </div>
  )
}
