import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { testimonials } from '@/lib/data/testimonials'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  // Consent and compliance approval must be confirmed before enabling publication.
  // Do not expose unapproved images merely because their URLs are known.
  if (process.env.NODE_ENV !== 'development') return new Response(null, { status: 404 })
  const { id } = await params
  const testimonial = testimonials.find(item => item.id === id)
  if (!testimonial) return new Response(null, { status: 404 })
  try {
    const image = await readFile(path.join(process.cwd(), 'assets', 'testimonials', testimonial.imageFile))
    return new Response(new Uint8Array(image), {
      headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, noimageindex' },
    })
  } catch {
    return new Response(null, { status: 404 })
  }
}
