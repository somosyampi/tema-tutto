import { CopyCode } from '../../src/copy'
import { Head, Hint, Section, type Props, type Settings } from '../../src/shared'

export default function Coupons({ settings, preview }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.code)
  if (!items.length) return preview && <Hint>Cadastre os cupons com o código, o desconto e as regras de cada um.</Hint>

  return (
    <Section name="coupons" settings={settings} label={settings.title || 'Cupons'} attrs={{ 'data-style': settings.style }}>
      <Head title={settings.title} subtitle={settings.subtitle} />
      <ul className="coupons">
        {items.map((item, index) => (
          <li key={index} className="coupon">
            <p className="coupon-value">{item.value || 'Cupom'}</p>
            <div className="coupon-info">
              {item.text && <p className="coupon-text">{item.text}</p>}
              <CopyCode code={item.code} />
              {item.note && <p className="coupon-note">{item.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
