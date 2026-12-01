import { Accordion } from '@yampi/store-components/accordion'
import { CartProvider } from '@yampi/store-components/cart'
import { Combos } from '@yampi/store-components/combos'
import { CookieNotice } from '@yampi/store-components/cookie-notice'
import { Crumbs } from '@yampi/store-components/crumbs'
import { Footer } from '@yampi/store-components/footer'
import { Header } from '@yampi/store-components/header'
import { JsonLd } from '@yampi/store-components/json-ld'
import { KitOffer } from '@yampi/store-components/kit'
import { plain } from '@yampi/store-components/lib/format'
import type { Sort } from '@yampi/store-components/lib/routes'
import { productSchema } from '@yampi/store-components/lib/schema'
import type { Category } from '@yampi/store-components/lib/types'
import { Listing } from '@yampi/store-components/listing'
import { ProductGrid } from '@yampi/store-components/product-card'
import { ProductView } from '@yampi/store-components/product-view'
import { Prose } from '@yampi/store-components/prose'
import { Questions } from '@yampi/store-components/questions'
import { Reviews } from '@yampi/store-components/reviews'
import { Notice, TopBar } from '@yampi/store-components/topbar'
import { Video } from '@yampi/store-components/video'
import type { ListingPage, Model, ProductPage, SectionModel, Store } from '@yampi/storefront-core/model'
import { sections as registry } from '@yampi/storefront-core/sections'
import type { GroupKind } from '@yampi/storefront-core/theme'
import type { CSSProperties, ReactNode } from 'react'
import { CARD_LABELS, CARD_SIZES, Hint, type Settings } from './shared'

const PHOTO_SIZES = '(min-width: 900px) 40vw, 76vw'
const THUMB = { width: 64, height: 80 }
const SORTS: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const LISTING_LABELS = { count_one: '{count} peça', count_other: '{count} peças', empty: 'Nenhuma peça encontrada.', results_one: 'Ver {count} peça', results_other: 'Ver {count} peças' }
const CART_LABELS = { title: 'Sacola', close: 'Fechar sacola', empty: 'Sua sacola está vazia.', failed: 'Não foi possível atualizar a sacola. Tente novamente.' }
const CART_BUTTON_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }
const PRODUCT_LABELS = { add: 'Adicionar à sacola' }
const KIT_LABELS = { add: 'Adicionar kit à sacola' }

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free

  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].filter(Boolean).join(' · ')
}

function Popular({ title, terms }: { title: string | null; terms: string[] }) {
  return (
    <nav className="popular" aria-label={title || 'Os mais buscados'}>
      {title && <p className="eyebrow">{title}</p>}
      <div className="chips">
        {terms.map((term) => (
          <a key={term} href={`/busca?q=${encodeURIComponent(term)}`}>
            {term}
          </a>
        ))}
      </div>
    </nav>
  )
}

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((child) => `${category.slug}/${child.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

function ListingContent({ store, listing, quickBuy, settings, empty, after }: { store: Store; listing: ListingPage; quickBuy: boolean; settings: Settings; empty?: string; after?: ReactNode }) {
  const found = listing.context === 'category' ? findCategory(store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []

  return (
    <div
      className="listing-options"
      data-align={settings.title_align}
      data-filters={settings.filters}
      data-crumbs={settings.show_breadcrumbs ? undefined : 'off'}
      data-count={settings.show_count ? undefined : 'off'}
      style={{ '--columns': settings.columns, '--columns-mobile': settings.columns_mobile } as CSSProperties}
    >
      <Listing
        {...listing}
        facets={settings.filters === 'hidden' ? [] : listing.facets}
        description={settings.show_description ? listing.description : null}
        sorts={SORTS.filter((sort) => settings[`sort_${sort}`])}
        quickBuy={quickBuy}
        sizes={CARD_SIZES}
        labels={empty ? { ...LISTING_LABELS, empty } : LISTING_LABELS}
        cardLabels={CARD_LABELS}
        trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []}
      >
        {parent && siblings.length > 0 && (
          <nav aria-label="Subcategorias" className="chips">
            <a href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
              Tudo
            </a>
            {siblings.map((child) => (
              <a key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                {child.name}
              </a>
            ))}
          </nav>
        )}
      </Listing>
      {after}
    </div>
  )
}

const cartOptions = (settings: Settings) => ({
  variant: settings.cart_layout as string,
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: (settings.cart_empty_link as string | null) || '/' } : undefined,
  },
})

function Section({ section, model }: { section: SectionModel; model: Model }) {
  const settings = section.settings as Settings
  const { store } = model
  const quickBuy = model.settings.quick_buy !== false
  const preview = model.preview === true
  const Own = registry[section.type]
  if (Own) return <Own id={section.id} settings={settings} store={store} model={model} preview={preview} />

  switch (section.type) {
    case 'announcement': {
      const text = settings.text || payment(store)
      return text && <Notice notice={{ text, link: settings.link, background: settings.background, color: settings.color, onlyHome: settings.only_home }} storeUrl={store.base_url} />
    }
    case 'topbar':
      return <TopBar whatsapp={settings.whatsapp ? store.company.whatsapp : null} phone={settings.phone ? store.company.phone : null} tracking={settings.tracking} storeUrl={store.base_url} />
    case 'header':
      return (
        <Header
          name={store.name}
          logo={store.logo_url}
          categories={store.categories}
          promotions={settings.promotions ? store.promotions : []}
          search={{
            endpoint: model.searchUrl,
            storeId: store.id,
            complete: settings.search_complete !== false,
            popular: settings.search_popular !== false,
            labels: settings.search_placeholder ? { placeholder: settings.search_placeholder } : undefined,
          }}
          cart={{ labels: CART_BUTTON_LABELS }}
        />
      )
    case 'footer': {
      const { company } = store
      return (
        <Footer
          name={store.name}
          description={store.description}
          categories={store.categories}
          pages={store.pages}
          payments={store.payments}
          company={company}
          contact={{ whatsapp: settings.whatsapp ? company.whatsapp : null, phone: settings.phone ? company.phone : null, email: settings.email ? company.email : null }}
          social={Object.fromEntries(NETWORKS.filter((network) => settings[network]).map((network) => [`${network}_url`, company.social[`${network}_url`]]))}
        >
          <p className="footer-legal">
            Vitrine headless construída com as{' '}
            <a href="https://docs.yampi.com.br" rel="noopener">
              APIs públicas da Yampi
            </a>
            .
          </p>
        </Footer>
      )
    }
    case 'product-main':
      return model.page === 'product' && <ProductContent store={store} product={model.product} siteUrl={model.siteUrl} settings={settings} />
    case 'product-combos':
      if (model.page !== 'product') return null
      if (!model.product.combos.length) return preview && <Hint>Este produto não tem compre junto. A seção aparece nos produtos que têm.</Hint>
      return (
        <div className="page">
          <Combos combos={model.product.combos} />
        </div>
      )
    case 'product-feedback': {
      if (model.page !== 'product') return null
      const { rated, questions, totals } = model.product
      if (!(rated?.ratings.total ?? 0) && !questions.length) return preview && <Hint>Este produto ainda não tem avaliações nem dúvidas. A seção aparece quando ele tiver.</Hint>
      return (
        <div className="page">
          <Feedback rated={rated} questions={questions} totals={totals} visible={settings.visible} />
        </div>
      )
    }
    case 'product-related':
      if (model.page === 'product' && !model.product.similars.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>
      return (
        model.page === 'product' && (
          <div className="page">
            <section className="section">
              <header className="section-head">
                <h2>{settings.title}</h2>
              </header>
              <ProductGrid products={model.product.similars} sizes={CARD_SIZES} quickBuy={quickBuy} labels={CARD_LABELS} />
            </section>
          </div>
        )
      )
    case 'search-main': {
      const term = model.page === 'listing' ? (model.listing.extra?.q ?? '') : ''
      const fill = (text: string | null) => (text ?? '').replaceAll('{busca}', () => term)
      const terms = model.page === 'search-empty' ? model.popular : model.page === 'listing' ? model.listing.popular : undefined
      const popular = settings.show_popular && terms?.length ? <Popular title={settings.popular_title} terms={terms} /> : null
      if (model.page === 'search-empty')
        return (
          <div className="page">
            <header className="listing-head">
              <h1>Busca</h1>
            </header>
            <p className="empty">{settings.short_text}</p>
            {popular}
          </div>
        )
      return (
        model.page === 'listing' && (
          <ListingContent
            store={store}
            listing={{ ...model.listing, title: fill(settings.title) || model.listing.title }}
            quickBuy={quickBuy}
            settings={settings}
            empty={fill(settings.empty_text)}
            after={model.listing.products.length ? null : popular}
          />
        )
      )
    }
    case 'listing-main':
      return model.page === 'listing' && <ListingContent store={store} listing={model.listing} quickBuy={quickBuy} settings={settings} />
    case 'page-content':
      return (
        model.page === 'content' && (
          <article className="page page-narrow">
            <Crumbs trail={[]} current={model.content.name} siteUrl={model.siteUrl} />
            <h1>{model.content.name}</h1>
            <Prose html={model.content.html} level={2} />
          </article>
        )
      )
    default:
      return null
  }
}

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => (
    // @ts-expect-error
    <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group}>
      <Section section={section} model={model} />
    </yampi-section>
  ))
}

export function PageSections({ model }: { model: Model }) {
  return (
    <CartProvider checkout={model.store.checkout} labels={CART_LABELS} {...cartOptions(model.settings)}>
      <Sections model={model} />
    </CartProvider>
  )
}

function HomeContent({ model }: { model: Model }) {
  const { collections } = model.store

  return (
    <div className="home">
      <h1 className="sr-only">{model.store.name}</h1>
      <Sections model={model} />

      {collections.length > 0 && (
        <section className="section collections">
          <h2 className="eyebrow">Coleções</h2>
          <ul>
            {collections.map((collection) => (
              <li key={collection.id}>
                <a href={`/${collection.slug}/l`}>{collection.name}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function ProductContent({ store, product, siteUrl, settings }: { store: Store; product: ProductPage; siteUrl: string; settings: Settings }) {
  return (
    <div className="page">
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={product.tiers}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={store.cashbacks}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={{ ...PRODUCT_LABELS, add: settings.add_label || PRODUCT_LABELS.add }}
      >
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {product.description && (
          <Accordion title="Descrição" open={settings.description_open}>
            <Prose html={product.description} />
          </Accordion>
        )}
        {settings.show_specifications && product.specifications && (
          <Accordion title="Detalhes">
            <Prose html={product.specifications} />
          </Accordion>
        )}
        {settings.show_shipping && (
          <Accordion title="Entrega e trocas">
            <div className="prose">
              <p>O frete e o prazo de entrega são calculados no checkout, a partir do seu CEP.</p>
              <ul>
                {store.pages.map((page) => (
                  <li key={page.slug}>
                    <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </Accordion>
        )}
      </ProductView>
    </div>
  )
}

function Feedback({ rated, questions, totals, visible = 4 }: Pick<ProductPage, 'rated' | 'questions' | 'totals'> & { visible?: number }) {
  const reviews = rated && rated.ratings.total > 0 && <Reviews {...rated} visible={visible} />
  const asked = questions.length > 0 && <Questions questions={questions} />
  if (!reviews && !asked) return null
  if (!reviews || !asked) return <div className="feedback">{reviews || asked}</div>

  return (
    <div className="feedback tabs">
      <input type="radio" name="feedback" id="aba-avaliacoes" className="tab-reviews" defaultChecked />
      <label htmlFor="aba-avaliacoes">
        Avaliações <span>{totals[0]}</span>
      </label>
      <input type="radio" name="feedback" id="aba-duvidas" className="tab-questions" />
      <label htmlFor="aba-duvidas">
        Dúvidas <span>{totals[1]}</span>
      </label>
      {reviews}
      {asked}
    </div>
  )
}

function Content({ model }: { model: Model }) {
  if (model.page === 'home') return <HomeContent model={model} />
  if (model.page === 'listing' || model.page === 'product' || model.page === 'content' || model.page === 'search-empty') return <Sections model={model} />
  return (
    <div className="page page-narrow not-found">
      <p className="eyebrow">Erro 404</p>
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado ou o produto saiu de linha.</p>
      <a href="/" className="button">
        Voltar para a loja
      </a>
    </div>
  )
}

const NETWORKS = ['facebook', 'instagram', 'youtube', 'pinterest', 'tiktok', 'twitter']

export function Page({ model }: { model: Model }) {
  const { store } = model

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <CartProvider checkout={store.checkout} labels={CART_LABELS} {...cartOptions(model.settings)}>
        <Sections model={model} sections={model.groups?.header ?? []} group="header" />
        <main id="conteudo">
          <Content model={model} />
        </main>
        <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
      </CartProvider>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </>
  )
}

declare const __CLIENT_SCRIPT__: string
