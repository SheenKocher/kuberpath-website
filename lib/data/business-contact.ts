export type BusinessContact = {
  brand: string; visualBrand: string; tagline: string
  name: string; givenName: string; familyName: string; designation: string
  businessDesignation: string; arn: string; phone: string; displayPhone: string
  whatsapp: string; email: string; website: string; canonicalUrl: string
  address: { street: string; city: string; postalCode: string; region: string; country: string; display: string; full: string }
  introduction: string; shareMessage: string; metadataDescription: string
  logo: string; logoSource: string; portrait: string; portraitSource: string; previewImage: string
  vcardFilename: string; disclaimer: string
}

export const businessContact: BusinessContact = {
  brand: 'KuberPath Investments',
  visualBrand: 'Kube₹Path Investments',
  tagline: 'Your Path to Prosperity',
  name: 'Apoorva Kocher', givenName: 'Apoorva', familyName: 'Kocher',
  designation: 'Founder',
  businessDesignation: 'AMFI-registered Mutual Fund Distributor', arn: '357188',
  phone: '+919319980660', displayPhone: '+91 93199 80660', whatsapp: '919319980660',
  email: 'letstalk@kuberpath.com', website: 'https://kuberpath.com', canonicalUrl: 'https://kuberpath.com/connect',
  address: {
    street: 'A-531, Sector-19', city: 'Noida', postalCode: '201301', region: 'Uttar Pradesh', country: 'India',
    display: 'A-531, Sector-19, Noida – 201301',
    full: 'A-531, Sector-19, Noida – 201301, Uttar Pradesh, India',
  },
  introduction: 'Making wealth creation accessible through personalised, goal-oriented investment solutions.',
  shareMessage: 'Connect with Apoorva Kocher, Founder of KuberPath Investments. Explore our services and save our contact details.',
  metadataDescription: 'Your Path to Prosperity. Explore our services, connect with us and save our contact details.',
  logo: '/images/connect-logo.webp', logoSource: '/kuberpath-logo.png', portraitSource: '/images/apoorva-kocher.png', portrait: '/images/connect-founder.webp',
  previewImage: '/images/ecard-preview.jpg',
  vcardFilename: 'Apoorva-Kocher-KuberPath.vcf',
  disclaimer: 'Mutual Fund investments are subject to market risks, read all scheme related documents carefully.',
}

export const contactLinks = {
  call: `tel:${businessContact.phone}`,
  whatsapp: `https://wa.me/${businessContact.whatsapp}`,
  email: `mailto:${businessContact.email}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessContact.address.full)}`,
}
