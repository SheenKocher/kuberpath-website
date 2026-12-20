import { testimonialsPublished } from '@/lib/features'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { testimonials } from '@/lib/data/testimonials'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!testimonialsPublished) return new Response(null, { status: 404 })
  const { id } = await params
  const testimonial = testimonials.find(item => item.id === id)
  if (!testimonial) return new Response(null, { status: 404 })
  const contentTypes: Record<string, string> = {
    '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  }
  const contentType = contentTypes[path.extname(testimonial.imageFile).toLowerCase()]
  if (!contentType) return new Response(null, { status: 404 })
  try {
    const image = await readFile(path.join(process.cwd(), 'assets', 'testimonials', testimonial.imageFile))
    return new Response(new Uint8Array(image), {
      headers: { 'Content-Type': contentType, 'Cache-Control': 'public, max-age=3600', 'X-Content-Type-Options': 'nosniff' },
    })
  } catch {
    return new Response(null, { status: 404 })
  }
}
