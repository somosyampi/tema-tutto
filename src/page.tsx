import { CartProvider } from '@useyampi/store-components/cart'
import { CookieNotice } from '@useyampi/store-components/cookie-notice'
import type { Model, SectionModel } from '@useyampi/storefront-core/model'
import { sections as registry } from '@useyampi/storefront-core/sections'
import type { GroupKind } from '@useyampi/storefront-core/theme'
import { guessIcon, Icon } from './icons'
import type { Settings } from './shared'
import Link from './shims/link'

const CART_LABELS = {
  title: 'Sua sacola',
  close: 'Fechar sacola',
  empty: 'Sua sacola está vazia.',
  failed: 'Não foi possível atualizar a sacola. Tente de novo.',
  savings: 'Você economiza',
  checkout: 'Fechar pedido',
}

const cartOptions = (settings: Settings) => ({
  variant: settings.cart_layout as string,
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: (settings.cart_empty_link as string | null) || '/' } : undefined,
  },
})

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => {
    const Own = registry[section.type]

    return (
      // @ts-expect-error
      <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group}>
        {Own && <Own id={section.id} settings={section.settings} store={model.store} model={model} preview={model.preview === true} />}
      </yampi-section>
    )
  })
}

export function PageSections({ model }: { model: Model }) {
  return (
    <CartProvider checkout={model.store.checkout} labels={CART_LABELS} {...cartOptions(model.settings)}>
      <Sections model={model} />
    </CartProvider>
  )
}

function NotFound({ model }: { model: Model }) {
  return (
    <div className="lost">
      <p className="lost-code" aria-hidden="true">
        404
      </p>
      <h1>Não encontramos esta página</h1>
      <p>O endereço pode ter mudado, ou o produto saiu de linha. Que tal procurar por um departamento?</p>
      <nav className="chips" aria-label="Departamentos">
        {model.store.categories.map((category) => (
          <Link key={category.id} href={`/${category.slug}`}>
            <Icon name={guessIcon(category.name)} />
            {category.name}
          </Link>
        ))}
      </nav>
      <Link href="/" className="button">
        Ir para a página inicial
      </Link>
    </div>
  )
}

function Content({ model }: { model: Model }) {
  if (model.page === 'not-found') return <NotFound model={model} />
  if (model.page !== 'home') return <Sections model={model} />

  return (
    <>
      <h1 className="sr-only">{model.store.name}</h1>
      <Sections model={model} />
    </>
  )
}

export function Page({ model }: { model: Model }) {
  const { store, settings } = model

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <CartProvider checkout={store.checkout} labels={CART_LABELS} {...cartOptions(settings)}>
        <div className="site" data-panels={settings.panels} data-card={settings.card_style}>
          <Sections model={model} sections={model.groups?.header ?? []} group="header" />
          <main id="conteudo" data-width={model.settings.page_layout === 'full' ? 'full' : undefined}>
            <Content model={model} />
          </main>
          <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
        </div>
      </CartProvider>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </>
  )
}

declare const __CLIENT_SCRIPT__: string
