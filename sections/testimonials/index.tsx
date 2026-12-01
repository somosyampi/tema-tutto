import { Rating } from '@yampi/store-components/rating'
import type { ReviewValue } from '@yampi/storefront-core/model'
import type { CSSProperties } from 'react'
import type { Props } from '../../src/shared'
import Link from '../../src/shims/link'

const EXAMPLES: ReviewValue[] = [1, 2, 3].map((id) => ({
  id: -id,
  rating: 5,
  name: 'Nome do cliente',
  message: 'O depoimento de quem comprou aparece aqui, com a nota que deu ao produto.',
  created_at: { date: '' },
  product: null,
}))

export default function Testimonials({ settings, preview }: Props) {
  const reviews: ReviewValue[] = settings.reviews.length || !preview ? settings.reviews : EXAMPLES
  const { title, visible = 4 } = settings
  if (!reviews.length) return null

  return (
    <section className="testimonials" style={{ '--visible': visible } as CSSProperties}>
      {title && <h2>{title}</h2>}
      <ul>
        {reviews.map((review, index) => (
          <li key={index} className="testimonial">
            <Rating value={review.rating} />
            <blockquote>{review.message}</blockquote>
            <p className="byline">
              <strong>{review.name}</strong> {review.product && <Link href={`/produto/${review.product.slug}`}>{review.product.name}</Link>}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
