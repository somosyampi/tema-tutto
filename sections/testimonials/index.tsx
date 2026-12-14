import { day } from '@useyampi/store-components/lib/format'
import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import { Head, Hint, Section, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Testimonials({ settings, preview }: Props) {
  const reviews = settings.reviews as ReviewValue[]
  if (!reviews.length) return preview && <Hint>Escolha as avaliações que vão aparecer nos depoimentos.</Hint>

  return (
    <Section name="testimonials" settings={settings} label={settings.title || 'Depoimentos'} attrs={{ 'data-layout': settings.layout }}>
      <Head title={settings.title} />
      <div className={settings.layout === 'carrossel' ? 'rail' : undefined}>
        <ul className="quotes" data-rail={settings.layout === 'carrossel' || undefined}>
          {reviews.map((review) => (
            <li key={review.id} className="quote">
              <Rating value={review.rating} />
              <blockquote>{review.message}</blockquote>
              <p className="byline">
                <strong>{review.name}</strong> <time dateTime={review.created_at.date.slice(0, 10)}>{day(review.created_at.date)}</time>
              </p>
              {review.product && (
                <Link href={`/produto/${review.product.slug}`} className="quote-product">
                  {review.product.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
