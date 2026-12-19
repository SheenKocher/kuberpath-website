import type { BusinessContact } from './data/business-contact'

const escapeValue = (value: string) => value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,')

// Fold at 75 UTF-8 octets, preserving complete code points and CRLF endings.
function foldLine(line: string) {
  const encoder = new TextEncoder()
  let result = '', length = 0
  for (const character of line) {
    const bytes = encoder.encode(character).length
    if (length + bytes > 75) { result += '\r\n '; length = 1 }
    result += character
    length += bytes
  }
  return result
}

export function createVCard(contact: BusinessContact): string {
  const address = contact.address
  return [
    'BEGIN:VCARD', 'VERSION:3.0',
    `N:${escapeValue(contact.familyName)};${escapeValue(contact.givenName)};;;`,
    `FN:${escapeValue(contact.name)}`,
    `ORG:${escapeValue(contact.brand)}`,
    `TITLE:${escapeValue(contact.designation)}`,
    `TEL;TYPE=WORK,VOICE:${contact.phone}`,
    `EMAIL;TYPE=INTERNET,WORK:${escapeValue(contact.email)}`,
    `URL:${contact.website}`,
    `ADR;TYPE=WORK:;;${[address.street, address.city, address.region, address.postalCode, address.country].map(escapeValue).join(';')}`,
    'END:VCARD',
  ].map(foldLine).join('\r\n') + '\r\n'
}
