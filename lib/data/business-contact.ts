export type BusinessContact = {
  brand: string; visualBrand: string; tagline: string
  name: string; givenName: string; familyName: string; designation: string
  businessDesignation: string; arn: string; phone: string; displayPhone: string
  whatsapp: string; email: string; website: string; canonicalUrl: string; linkedin: string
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
  linkedin: 'https://www.linkedin.com/in/apoorva-kocher-2b4a3712b/',
  businessDesignation: 'AMFI-registered Mutual Fund Distributor', arn: '357188',
  phone: '+919319980660', displayPhone: '+91 93199 80660', whatsapp: '919319980660',
  email: 'letstalk@kuberpath.com', website: 'https://kuberpath.com', canonicalUrl: 'https://kuberpath.com/connect',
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
}
