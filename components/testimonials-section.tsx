import { testimonials } from '@/lib/data/testimonials'
import { TestimonialsCarousel } from './testimonials-carousel'

export function TestimonialsSection() {
  // Intentionally fail closed, including on publicly hosted production previews.
  // Enable production only after consent, quote approval, and regulatory review.
  if (process.env.NODE_ENV !== 'development') return null
  return <TestimonialsCarousel items={testimonials} />
}
