import { Crumbs } from '@useyampi/store-components/crumbs'
import { Prose } from '@useyampi/store-components/prose'
import { Icon } from '../../src/icons'
import type { Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function PageContent({ store, model }: Props) {
  if (model.page !== 'content') return null
  const { content } = model

  return (
    <div className="help">
      <Crumbs trail={[]} current={content.name} siteUrl={model.siteUrl} />
      <div className="help-body">
        {store.pages.length > 1 && (
          <nav className="help-nav" aria-label="Atendimento">
            <p>
              <Icon name="headset" />
              Atendimento
            </p>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`} aria-current={page.name === content.name ? 'page' : undefined}>
                    {page.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <article className="help-article">
          <h1>{content.name}</h1>
          <Prose html={content.html} level={2} />
        </article>
      </div>
    </div>
  )
}
