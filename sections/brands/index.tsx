import { Head, route, Section, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Brands({ settings, store, preview }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.name || item.image)
  const shown = items.length || !preview ? items : ['Marca', 'Marca', 'Marca', 'Marca', 'Marca', 'Marca'].map((name) => ({ name }) as Settings)
  if (!shown.length) return null

  return (
    <Section name="brands" settings={settings} label={settings.title || 'Marcas'} attrs={{ 'data-layout': settings.layout, 'data-gray': settings.grayscale || undefined }}>
      <Head title={settings.title} />
      <ul className="brands">
        {shown.map((item, index) => {
          const logo = item.image ? <Image src={item.image.url} alt={item.name || item.image.alt || ''} width={180} height={90} sizes="180px" /> : <span>{item.name}</span>
          return <li key={index}>{item.link ? <Link href={route(item.link, store)}>{logo}</Link> : <span className="brand">{logo}</span>}</li>
        })}
      </ul>
    </Section>
  )
}
