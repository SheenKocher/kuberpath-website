// Run with: node --experimental-strip-types scripts/generate-connect-assets.mjs
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { businessContact as contact } from '../lib/data/business-contact.ts'

const publicRoot = fileURLToPath(new URL('../public/', import.meta.url))
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
await mkdir(`${publicRoot}/images`, { recursive: true })
await sharp(`${publicRoot}${contact.portraitSource}`).rotate().resize({ width: 400, withoutEnlargement: true }).webp({ quality: 86 }).toFile(`${publicRoot}${contact.portrait}`)

await sharp(`${publicRoot}${contact.logoSource}`).resize({ width: 600 }).webp({ lossless: true }).toFile(`${publicRoot}${contact.logo}`)
const logo = await sharp(`${publicRoot}${contact.logoSource}`).resize({ width: 340 }).png().toBuffer()
const portrait = await sharp(`${publicRoot}${contact.portraitSource}`).rotate().resize({ width: 350 }).png().toBuffer()
const portraitMeta = await sharp(portrait).metadata()
const illustration = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#164D40"/>
  <g fill="none" stroke="#BA9860" stroke-width="1.4" opacity=".35"><path d="M700 630C645 480 748 502 724 351S715 82 887 47s234 24 340-47"/><path d="M715 630C660 480 763 502 739 351S730 82 902 47s234 24 340-47"/></g>
  <rect x="758" y="131" width="374" height="${portraitMeta.height + 24}" rx="12" fill="none" stroke="#BA9860" stroke-width="2"/>
  <g font-family="Georgia, serif" fill="#F8F6EF"><text x="72" y="245" font-size="65">${escape(contact.name)}</text></g>
  <g font-family="Arial, sans-serif" fill="#E1EBE4"><text x="76" y="285" font-size="26">${escape(contact.designation)}</text></g>
  <g font-family="Arial, sans-serif" fill="#F8F6EF">
    <text x="76" y="365" font-size="30">${escape(contact.displayPhone)}</text>
    <text x="76" y="410" font-size="24">${escape(contact.address.display)}</text>
    <text x="76" y="442" font-size="22" fill="#E1EBE4">${escape(contact.address.region)}, ${escape(contact.address.country)}</text>
  </g>
  <path d="M76 490h62" stroke="#BA9860" stroke-width="2"/>
  <text x="76" y="536" font-family="Georgia, serif" font-size="32" font-style="italic" fill="#D8BC8B">${escape(contact.tagline)}</text>
</svg>`)
await sharp(illustration).composite([{ input: logo, left: 72, top: 62 }, { input: portrait, left: 770, top: 143 }]).jpeg({ quality: 88, mozjpeg: true }).toFile(`${publicRoot}${contact.previewImage}`)
console.log('Generated optimized founder portrait and 1200 × 630 e-card preview from existing assets.')
