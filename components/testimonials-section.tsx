import { testimonialsPublished } from '@/lib/features'
import { testimonials } from '@/lib/data/testimonials'
import { TestimonialsCarousel } from './testimonials-carousel'

export function TestimonialsSection() {
  if (!testimonialsPublished) return null
  return <TestimonialsCarousel items={testimonials} />
}
