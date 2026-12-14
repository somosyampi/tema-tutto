import type { CollectionValue } from '@useyampi/storefront-core/model'
import { cardOptions, ExampleCards, Products } from '../../src/card'
import { Head, Hint, More, Section, type Props, type Settings } from '../../src/shared'

export default function Tabs({ id, settings, model, preview }: Props) {
  const columns = Number(settings.columns) || 5
  const tabs = (settings.tabs as Settings[]).flatMap((tab) => {
    const collection = tab.collection as CollectionValue | null
    return collection?.products.length ? [{ label: (tab.label as string) || collection.name, collection }] : []
  })

  if (!tabs.length)
    return (
      preview && (
        <Section name="tabs" settings={settings}>
          <Head title={settings.title} />
          <ExampleCards columns={columns} count={columns} />
          <Hint>Crie as abas e escolha uma coleção para cada uma.</Hint>
        </Section>
      )
    )

  const options = cardOptions(model)

  return (
    <Section name="tabs" settings={settings} label={settings.title || 'Vitrine'}>
      <Head title={settings.title} />
      <div className="tabs" data-style={settings.tab_style}>
        <div className="tab-list" role="radiogroup" aria-label={settings.title || 'Departamentos'}>
          {tabs.map((tab, index) => (
            <label key={tab.collection.id + tab.label}>
              <input type="radio" name={`${id}-aba`} defaultChecked={index === 0} />
              <span>{tab.label}</span>
            </label>
          ))}
        </div>
        {tabs.map((tab) => (
          <div key={tab.collection.id + tab.label} className="tab-panel" role="group" aria-label={tab.label}>
            <Products products={tab.collection.products.slice(0, settings.limit ?? 10)} options={options} columns={columns} layout={settings.layout} />
            {settings.link_label && <More label={`${settings.link_label}: ${tab.label}`} href={`/colecao/${tab.collection.slug}`} />}
          </div>
        ))}
      </div>
    </Section>
  )
}
