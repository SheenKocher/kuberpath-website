import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const referenceRoot = fileURLToPath(new URL('../../references/assets/testimonials/', import.meta.url))
// Keep unapproved portraits out of public/. Only the development-only route serves them.
const outputRoot = fileURLToPath(new URL('../assets/testimonials/', import.meta.url))
const images = [
  ['Rakesh_Madan.png', 'rakesh-madan.webp'],
  ['Janaradhan.jpeg', 'janardhan-thapliyal.webp'],
  ['sonika_testimonial.jpeg', 'sonika-thapliyal.webp'],
  ['vasu_testimonial.jpeg', 'vasu-avasthi.webp'],
]
await mkdir(outputRoot, { recursive: true })
for (const [source, destination] of images) {
  const result = await sharp(referenceRoot + source).rotate().resize({ width: 900, height: 1100, fit: 'inside', withoutEnlargement: true }).webp({ quality: 86 }).toFile(outputRoot + destination)
  console.log(`${destination}: ${result.width} × ${result.height}, ${Math.round(result.size / 1024)} KB`)
}
