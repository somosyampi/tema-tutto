import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const NETWORKS = [
  ['facebook', 'Facebook'],
  ['instagram', 'Instagram'],
  ['youtube', 'YouTube'],
  ['pinterest', 'Pinterest'],
  ['tiktok', 'TikTok'],
  ['twitter', 'X'],
]

export default function Footer({ settings, store, model }: Props) {
  const style = (model.settings.footer_style as string) ?? 'colunas'
  const { company } = store
  const whatsapp = settings.whatsapp ? company.whatsapp : null
  const phone = settings.phone ? company.phone : null
  const email = settings.email ? company.email : null
  const address = settings.address ? company.address.full_address : null
  const social = NETWORKS.filter(([network]) => settings[network] && company.social[`${network}_url`])
  const links = (settings.links as Settings[]).filter((link) => link.label && link.link)
  const seals = ((settings.seals ?? []) as Settings[]).filter((seal) => seal.image)
  const newsHref = settings.news_link ? route(settings.news_link, store) : company.whatsapp ? whatsappUrl(company.whatsapp) : null
  const external = !!newsHref && /^https?:/.test(newsHref)
  const support = whatsapp || phone || email || address || settings.hours
  const about = settings.about || store.description

  return (
    <footer className="ft" data-style={style}>
      {newsHref && settings.news_label && (
        <div className="ft-news">
          <div className="ft-news-in">
            <Icon name="mail" />
            <div>
              {settings.news_title && <p className="ft-news-title">{settings.news_title}</p>}
              {settings.news_text && <p>{settings.news_text}</p>}
            </div>
            <Link href={newsHref} className="button" {...(external && { target: '_blank', rel: 'noopener' })}>
              {settings.news_label}
            </Link>
          </div>
        </div>
      )}

      <div className="ft-main">
        <div className="ft-brand">
          <Link href="/" className="ft-logo">
            {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="240px" /> : store.name}
          </Link>
          {about && about !== store.name && <p>{about}</p>}
          {social.length > 0 && (
            <ul className="ft-social">
              {social.map(([network, label]) => (
                <li key={network}>
                  <a href={company.social[`${network}_url`]!} target="_blank" rel="noopener" aria-label={label}>
                    <Icon name={network} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {settings.show_departments && store.categories.length > 0 && (
          <nav className="ft-col" aria-label={settings.departments_title || 'Departamentos'}>
            <h2>{settings.departments_title || 'Departamentos'}</h2>
            <ul>
              {store.categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {store.pages.length > 0 && (
          <nav className="ft-col" aria-label={settings.pages_title || 'Institucional'}>
            <h2>{settings.pages_title || 'Institucional'}</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {links.length > 0 && (
          <nav className="ft-col" aria-label={settings.links_title || 'Ajuda'}>
            <h2>{settings.links_title || 'Ajuda'}</h2>
            <ul>
              {links.map((link, index) => (
                <li key={index}>
                  <Link href={route(link.link, store)}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {support && (
          <section className="ft-col ft-support" aria-label={settings.support_title || 'Atendimento'}>
            <h2>{settings.support_title || 'Atendimento'}</h2>
            <ul>
              {whatsapp && (
                <li>
                  <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
                    <Icon name="whatsapp" />
                    {whatsapp.formated_number}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>
                    <Icon name="phone" />
                    {phone.formated_number}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`}>
                    <Icon name="mail" />
                    {email}
                  </a>
                </li>
              )}
              {settings.hours && (
                <li>
                  <Icon name="clock" />
                  {settings.hours}
                </li>
              )}
              {address && (
                <li>
                  <Icon name="pin" />
                  {address}
                </li>
              )}
            </ul>
          </section>
        )}
      </div>

      {(settings.payments || settings.secure || seals.length > 0) && (
        <div className="ft-trust">
          {settings.payments && store.payments.length > 0 && (
            <div>
              <h2>Formas de pagamento</h2>
              <Payments payments={store.payments} />
            </div>
          )}
          {(settings.secure || seals.length > 0) && (
            <div>
              <h2>Segurança</h2>
              <ul className="seals">
                {settings.secure && (
                  <li className="seal-secure">
                    <Icon name="lock" />
                    <span>
                      <b>Site seguro</b>
                      <small>Conexão protegida</small>
                    </span>
                  </li>
                )}
                {seals.map((seal, index) => {
                  const image = <Image src={seal.image.url} alt={seal.alt || seal.image.alt || 'Selo'} width={120} height={48} sizes="120px" />
                  return <li key={index}>{seal.link ? <Link href={route(seal.link, store)}>{image}</Link> : image}</li>
                })}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="ft-legal">
        <p>
          © {new Date().getFullYear()} {store.name}. Todos os direitos reservados.
        </p>
        {(company.razao_social || company.cnpj) && <p>{[company.razao_social, company.cnpj && `CNPJ ${company.cnpj}`].filter(Boolean).join(' · ')}</p>}
      </div>

      {style === 'marca' && (
        <p className="ft-mark" aria-hidden="true" style={{ '--chars': Math.max(store.name.length, 6) } as CSSProperties}>
          {store.name}
        </p>
      )}
    </footer>
  )
}
