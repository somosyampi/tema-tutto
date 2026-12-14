import { CartButton } from '@useyampi/store-components/cart'
import type { Category } from '@useyampi/store-components/lib/types'
import { SearchBox } from '@useyampi/store-components/search'
import { guessIcon, Icon } from '../../src/icons'
import { route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }
const MENU = 'departamentos'

function Level({ categories, base }: { categories: Category[]; base: string }) {
  return (
    <ul>
      {categories.map((category) => {
        const href = `${base}/${category.slug}`
        return (
          <li key={category.id}>
            <Link href={href}>{category.name}</Link>
            {category.children?.data.length ? <Level categories={category.children.data} base={href} /> : null}
          </li>
        )
      })}
    </ul>
  )
}

export default function Header({ settings, store, model }: Props) {
  const style = (model.settings.header_style as string) ?? 'magazine'
  const label = settings.menu_label || 'Todos os departamentos'
  const links = (settings.links as Settings[]).filter((link) => link.label && link.link)
  const promotions = settings.promotions ? store.promotions : []
  const account = settings.account_link ? route(settings.account_link, store) : null
  const opened = store.categories.findIndex((category) => category.children?.data.length)
  const shortcuts = [
    ...links.map((link) => ({ label: link.label as string, href: route(link.link, store), hot: link.highlight === true })),
    ...promotions.map((promotion) => ({ label: promotion.name, href: `/promocao/${promotion.slug}`, hot: true })),
  ]

  return (
    <header
      className="hd"
      data-style={style}
      data-sticky={model.settings.header_sticky !== false || undefined}
      data-menu={model.settings.menu_mobile ?? 'gaveta'}
      data-transparent={model.settings.header_transparent === true || undefined}
    >
      <div className="hd-main">
        <div className="hd-row">
          <button className="hd-menu" popoverTarget={MENU} aria-label={label}>
            <Icon name="menu" />
            <span>Departamentos</span>
          </button>
          <Link href="/" className="logo">
            {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="280px" loading="eager" /> : store.name}
          </Link>
          <div className="hd-search">
            <SearchBox
              endpoint={model.searchUrl}
              storeId={store.id}
              complete={settings.search_complete !== false}
              popular={settings.search_popular !== false}
              terms={((settings.search_terms as string | null) ?? '').split('\n').map((term) => term.trim()).filter(Boolean)}
              labels={{ placeholder: settings.search_placeholder || 'Buscar', input: 'Buscar produtos', ...(settings.search_title && { top: settings.search_title }) }}
            />
          </div>
          <div className="hd-tools">
            {account && (
              <Link href={account} className="hd-account">
                <Icon name="user" />
                <span>
                  {settings.account_hint && <small>{settings.account_hint}</small>}
                  <b>{settings.account_label || 'Minha conta'}</b>
                </span>
              </Link>
            )}
            <CartButton labels={CART_LABELS} />
          </div>
        </div>
      </div>

      {style !== 'compacto' && (
        <nav className="hd-nav" aria-label="Departamentos e atalhos">
          <div className="hd-nav-row">
            <button className="hd-all" popoverTarget={MENU}>
              <Icon name="grid" />
              {label}
              <Icon name="down" />
            </button>
            <ul className="hd-links">
              {shortcuts
                .filter((shortcut) => shortcut.hot)
                .map((shortcut) => (
                  <li key={shortcut.href + shortcut.label} data-hot="">
                    <Link href={shortcut.href}>{shortcut.label}</Link>
                  </li>
                ))}
              {settings.show_categories &&
                store.categories.map((category) => (
                  <li key={category.id}>
                    <Link href={`/${category.slug}`}>{category.name}</Link>
                  </li>
                ))}
              {shortcuts
                .filter((shortcut) => !shortcut.hot)
                .map((shortcut) => (
                  <li key={shortcut.href + shortcut.label}>
                    <Link href={shortcut.href}>{shortcut.label}</Link>
                  </li>
                ))}
            </ul>
          </div>
        </nav>
      )}

      <nav id={MENU} popover="auto" className="mega" aria-label={label}>
        <div className="mega-head">
          <p>{label}</p>
          <button className="icon-button" popoverTarget={MENU} popoverTargetAction="hide" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        <div className="mega-body">
          <ul className="mega-list">
            {store.categories.map((category, index) => {
              const href = `/${category.slug}`
              const children = category.children?.data ?? []
              const name = (
                <>
                  <Icon name={guessIcon(category.name)} />
                  <span>{category.name}</span>
                </>
              )
              return (
                <li key={category.id}>
                  {children.length ? (
                    <details name="mega-departamentos" open={index === opened}>
                      <summary>
                        {name}
                        <Icon name="right" className="icon mega-chevron" />
                      </summary>
                      <div className="mega-sub">
                        <Link href={href} className="mega-all">
                          Ver tudo em {category.name}
                          <Icon name="arrow" />
                        </Link>
                        <Level categories={children} base={href} />
                      </div>
                    </details>
                  ) : (
                    <Link href={href}>{name}</Link>
                  )}
                </li>
              )
            })}
          </ul>
          {(shortcuts.length > 0 || account) && (
            <div className="mega-side">
              {shortcuts.length > 0 && (
                <>
                  <p className="mega-title">{settings.featured_title || 'Em destaque'}</p>
                  <ul>
                    {shortcuts.map((shortcut) => (
                      <li key={shortcut.href + shortcut.label}>
                        <Link href={shortcut.href} data-hot={shortcut.hot || undefined}>
                          {shortcut.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {account && (
                <Link href={account} className="mega-account">
                  <Icon name="user" />
                  {settings.account_label || 'Minha conta'}
                </Link>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
