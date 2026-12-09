'use client'

import { useState } from 'react'
import { DepthCarousel, type DepthCarouselItem } from '@/components/ui/depth-carousel'

const illustrations: DepthCarouselItem[] = [
  {"image": "/images/who-we-serve/photographs/working-professional.png", "label": "working professional", "alt": "A woman considering her work at a laptop beside a notebook and plant"},
  {"image": "/images/who-we-serve/photographs/business-owner.png", "label": "business owner", "alt": "A man working at a laptop in a clothing shop"},
  {"image": "/images/who-we-serve/photographs/college-student.png", "label": "college student", "alt": "A student holding books and wearing a backpack beside a graduation cap"},
  {"image": "/images/who-we-serve/photographs/young-aspirant.png", "label": "young aspirant", "alt": "A young woman looking upward thoughtfully beside an open book and flowers"},
  {"image": "/images/who-we-serve/photographs/financial-planning.png", "label": "individual planning their future", "alt": "A man considering financial plans beside a laptop and books"},
  {"image": "/images/who-we-serve/photographs/planning-together.png", "label": "couple planning together", "alt": "A couple talking together over books and a laptop"},
  {"image": "/images/who-we-serve/photographs/family-gathering.png", "label": "family gathering", "alt": "Family members of different generations gathered around a laptop"},
  {"image": "/images/who-we-serve/photographs/mother-and-child.png", "label": "mother and child", "alt": "A mother embracing her daughter beside botanical details"},
  {"image": "/images/who-we-serve/photographs/multigenerational-family.png", "label": "multigenerational family", "alt": "A multigenerational family sitting together with books and flowers"},
  {"image": "/images/who-we-serve/photographs/retired-couple.png", "label": "retired couple", "alt": "An older couple sitting together beside an open book and flowers"},
  {"image": "/images/who-we-serve/photographs/family-togetherness.png", "label": "family togetherness", "alt": "Three generations of a family sharing a warm moment together"},
]

export function AudienceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  return <DepthCarousel items={illustrations} activeIndex={activeIndex} onChange={setActiveIndex} />
}
