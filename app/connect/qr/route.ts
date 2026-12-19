import QRCode from 'qrcode'
import { businessContact } from '@/lib/data/business-contact'

export const dynamic = 'force-static'
export const runtime = 'nodejs'

export async function GET() {
  const png = await QRCode.toBuffer(businessContact.canonicalUrl, {
    type: 'png', width: 768, margin: 4, errorCorrectionLevel: 'M',
    color: { dark: '#164D40', light: '#FFFFFF' },
  })
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' },
  })
}
