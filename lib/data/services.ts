export type ServiceIllustration = { src: string; alt: string }
export type Service = {
  id: string
  slug: string
  name: string
  description?: string
  illustration?: ServiceIllustration
  detailedContent?: { heading: string; paragraphs: string[] }[]
  benefits?: string[]
  risks?: string[]
  considerations?: string[]
  faqs?: { question: string; answer: string }[]
}

export type ServiceCategory = {
  id: string
  label: string
  title: string
  illustration: 'growth' | 'protection' | 'legacy'
  services: Service[]
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'build', label: '01 — BUILD', title: 'Investment Solutions', illustration: 'growth',
    services: [
      { id: 'mutual-funds', slug: 'mutual-funds', name: 'Mutual Funds' },
      { id: 'stocks', slug: 'stocks', name: 'Stocks' },
      { id: 'portfolio-management', slug: 'portfolio-management-services', name: 'Portfolio Management Services (PMS)' },
      { id: 'international-investments', slug: 'international-investments', name: 'International Investments' },
      { id: 'real-estate', slug: 'real-estate-investments', name: 'Real Estate Investments' },
      { id: 'gold', slug: 'gold-investments', name: 'Gold Investments' },
    ],
  },
  {
    id: 'protect', label: '02 — PROTECT', title: 'Insurance & Protection', illustration: 'protection',
    services: [
      { id: 'life-insurance', slug: 'life-insurance', name: 'Life Insurance' },
      { id: 'health-insurance', slug: 'health-insurance', name: 'Health Insurance' },
      { id: 'vehicle-insurance', slug: 'vehicle-insurance', name: 'Vehicle Insurance' },
    ],
  },
  {
    id: 'preserve', label: '03 — PRESERVE', title: 'Estate & Business Solutions', illustration: 'legacy',
    services: [
      { id: 'wills', slug: 'wills', name: 'Wills' },
      { id: 'trusts', slug: 'trusts', name: 'Trusts' },
      { id: 'business-solutions', slug: 'business-solutions', name: 'Business Solutions' },
    ],
  },
]
