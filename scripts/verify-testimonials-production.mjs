// Start `next start` first, then run:
// node --experimental-strip-types scripts/verify-testimonials-production.mjs http://127.0.0.1:3004
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { testimonials } from '../lib/data/testimonials.ts'
import { testimonialsPublished } from '../lib/features.ts'

const root = fileURLToPath(new URL('../', import.meta.url))
const base = process.argv[2] ?? 'http://127.0.0.1:3004'
assert(testimonialsPublished, 'This verification expects testimonials to be published')
const page = await fetch(base)
assert.equal(page.status, 200)
const html = await page.text()
assert(html.includes('href="#testimonials"'), 'Missing navigation link')
assert(html.indexOf('id="founder"') < html.indexOf('id="testimonials"'))
assert(html.indexOf('id="testimonials"') < html.indexOf('id="partners"'))
assert(html.includes('aria-label="Previous testimonial"'))
assert(html.includes('aria-label="Next testimonial"'))
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;')
const tracePath = path.join(root, '.next/server/app/testimonials/portraits/[id]/route.js.nft.json')
const trace = JSON.parse(await readFile(tracePath, 'utf8'))
const bundled = new Set(trace.files.map(file => path.resolve(path.dirname(tracePath), file)))
const contentTypes = { '.png': 'image/png', '.webp': 'image/webp', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg' }
for (const item of testimonials) {
  assert(html.includes(escapeHtml(item.quote)), `Quote missing or changed: ${item.name}`)
  assert(html.includes(escapeHtml(item.name)), `Name missing: ${item.name}`)
  assert(html.includes(`src="${item.image}"`), `Portrait markup missing: ${item.name}`)
  const assetPath = path.join(root, 'assets/testimonials', item.imageFile)
  assert(bundled.has(assetPath), `Missing from deployment trace: ${item.imageFile}`)
  const response = await fetch(new URL(item.image, base))
  assert.equal(response.status, 200, item.name)
  assert.equal(response.headers.get('content-type'), contentTypes[path.extname(item.imageFile)])
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(assetPath))
  console.log(`PASS ${item.name}: quote, image, MIME type, bytes and deployment trace`)
}
assert.equal((await fetch(new URL('/testimonials/portraits/unknown-person', base))).status, 404)
console.log('PASS production placement, navigation, controls, all portraits and unknown-ID handling')
