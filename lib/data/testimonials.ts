export type Testimonial = {
  id: string
  name: string
  designation?: string
  theme?: string
  quote: string
  image: string
  imageFile: string
  imageAlt: string
  objectPosition: string
  approval: { clientConsent: boolean; quoteApproved: boolean; regulatoryCleared: boolean }
}

// Source: references/assets/testimonials/testimonials.txt (never served publicly).
// Supplied text is preserved verbatim, including “Ny experience” pending review.
// Preview only: production rendering and portrait access are deliberately disabled.
export const testimonials: Testimonial[] = [
  {
    "id": "rakesh-madan",
    "name": "Rakesh Madan",
    "theme": "Understanding Beyond Numbers",
    "quote": "What I appreciate about KuberPath Investments is their approach to understanding my family's financial aspirations before discussing investment options. They recognise that every individual has different priorities and responsibilities. The personalised attention and thoughtful conversations make the entire investment experience feel more meaningful.",
    "image": "/testimonials/portraits/rakesh-madan",
    "imageFile": "rakesh-madan.webp",
    "imageAlt": "Photograph supplied for Rakesh Madan",
    "objectPosition": "50% 35%",
    "approval": {
      "clientConsent": false,
      "quoteApproved": false,
      "regulatoryCleared": false
    }
  },
  {
    "id": "janardhan-thapliyal",
    "name": "Janardhan Thapliyal",
    "theme": "Making Investing Simpler",
    "quote": "Apoorva possesses a strong understanding of financial markets and investment products. Her ability to simplify complex financial concepts and explain them in a relatable manner is truly commendable. I would recommend connecting with her to anyone looking to better understand investments and make informed financial decisions.",
    "image": "/testimonials/portraits/janardhan-thapliyal",
    "imageFile": "janardhan-thapliyal.webp",
    "imageAlt": "Photograph supplied for Janardhan Thapliyal",
    "objectPosition": "50% 45%",
    "approval": {
      "clientConsent": false,
      "quoteApproved": false,
      "regulatoryCleared": false
    }
  },
  {
    "id": "sonika-thapliyal",
    "name": "Sonika Thapliyal",
    "theme": "A Relationship Beyond Investments",
    "quote": "What distinguishes Apoorva is her ability to combine professional expertise with a genuinely caring and approachable nature. She listens patiently, welcomes questions and takes the time to understand individual circumstances. Her sincerity, integrity and commitment to helping others are qualities that I deeply admire.",
    "image": "/testimonials/portraits/sonika-thapliyal",
    "imageFile": "sonika-thapliyal.webp",
    "imageAlt": "Photograph supplied for Sonika Thapliyal",
    "objectPosition": "50% 45%",
    "approval": {
      "clientConsent": false,
      "quoteApproved": false,
      "regulatoryCleared": false
    }
  },
  {
    "id": "vasu-avasthi",
    "name": "Vasu Avasthi",
    "theme": "Transparency That Builds Trust",
    "quote": "My experience with KuberPath Investments has been characterised by transparency, professionalism and consistent support. I appreciate the clarity with which investment options, associated risks and costs are explained. What I particularly value is their focus on building lasting relationships rather than simply facilitating transactions.",
    "image": "/testimonials/portraits/vasu-avasthi",
    "imageFile": "vasu-avasthi.webp",
    "imageAlt": "Photograph supplied for Vasu Avasthi",
    "objectPosition": "50% 45%",
    "approval": {
      "clientConsent": false,
      "quoteApproved": false,
      "regulatoryCleared": false
    }
  }
]
