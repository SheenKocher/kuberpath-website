'use client'

import { useState } from 'react'
import { DepthCarousel, type DepthCarouselItem } from '@/components/ui/depth-carousel'

const illustrations: DepthCarouselItem[] = [
  { image: '/images/who-we-serve/working-professionals.png', label: 'working professional', alt: 'A woman working at a laptop with a financial growth chart beside her' },
  { image: '/images/who-we-serve/business-owners.png', label: 'business owner', alt: 'A business owner at his laptop in a clothing shop' },
  { image: '/images/who-we-serve/college-students.png', label: 'college student', alt: 'A student carrying books and a backpack, with a graduation cap and rising chart' },
  { image: '/images/who-we-serve/young-investors.png', label: 'young investor', alt: 'A young man writing in a notebook and contemplating his aspirations' },
  { image: '/images/who-we-serve/individuals-and-families.png', label: 'family', alt: 'A multigenerational family gathered around a laptop at home' },
  { image: '/images/who-we-serve/single-mothers.png', label: 'mother and child', alt: 'A mother embracing her daughter beside symbols of growth and security' },
  { image: '/images/who-we-serve/farmers.png', label: 'farmer', alt: 'A farmer looking over cultivated fields' },
  { image: '/images/who-we-serve/rural-individuals.png', label: 'rural elder', alt: 'An older woman sitting beneath a tree in a rural village' },
  { image: '/images/who-we-serve/retired-couples.png', label: 'retired couple', alt: 'An older couple sitting together on a garden bench' },
]

export function AudienceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  return <DepthCarousel items={illustrations} activeIndex={activeIndex} onChange={setActiveIndex} />
}
