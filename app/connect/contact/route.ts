import { businessContact } from '@/lib/data/business-contact'
import { createVCard } from '@/lib/vcard'

export const dynamic = 'force-static'

export function GET() {
  return new Response(createVCard(businessContact), {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': `attachment; filename="${businessContact.vcardFilename}"`,
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
