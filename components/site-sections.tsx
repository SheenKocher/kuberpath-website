import { testimonialsPublished } from '@/lib/features'
import { SiteHeader } from '@/components/site-header'
import { WhyChooseUsSection } from '@/components/why-choose-us'
import { ServicesSection } from '@/components/services-section'
import { HeroLightbox } from '@/components/hero-lightbox'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail, MapPin, MessageSquareText, Phone } from 'lucide-react'
import { ConsultationForm } from '@/components/consultation-form'
import LogoCloudSwap from '@/components/ui/logo-clouds'
import { AudienceCarousel } from '@/components/audience-carousel'
import { FounderSection } from '@/components/founder-section'
import { AboutJourney } from '@/components/about-journey'

const navigation: [string, string][] = [
  ['Home', '#home'], ['About Us', '#about'], ['Services', '#services'], ['Why Choose Us', '#why'], ['Meet the Founder', '#founder'], ['Our Partners', '#partners'], ['Contact Us', '#contact'],
]

const partners = ['Abakkus Mutual Fund', 'Axis Mutual Fund', 'Bandhan Mutual Fund', 'Canara Robeco Mutual Fund', 'DSP Mutual Fund', 'Edelweiss Mutual Fund', 'HDFC Mutual Fund', 'Helios Mutual Fund', 'ICICI Prudential Mutual Fund', 'JioBlackRock Mutual Fund', 'Kotak Mahindra Mutual Fund', 'Mirae Asset Mutual Fund', 'Motilal Oswal Mutual Fund', 'Nippon India Mutual Fund', 'Old Bridge Mutual Fund', 'PPFAS Mutual Fund', 'SBI Mutual Fund', 'Tata Mutual Fund']
const partnerLogos: Record<string, string> = {
  'Abakkus Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/abakkus-H2nCeSoaFEaCkRdAlrTLVvj9hfJ3TP.png',
  'Axis Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1685592232463-HMvlPBLdLopvGbo5517t5bzGxWErlr.jpeg',
  'Bandhan Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bandhan-amc-commences-gift-city-operations-launches-three-india-focused-funds-uqfvt7vFIEMZvEnilbNVrwFJjsIW67.avif',
  'Canara Robeco Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/canara_robeco-yHNBZ5aMERaipD9k88fYLmzfCqge02.png',
  'DSP Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dsp-mf-8xy8tU61KvjuqTqMfijqSpAJbrw8Gc.webp',
  'Edelweiss Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Edelweiss%20Mutual%20Fund-TKKARSOYlWzTwYYcfABnk62LSS4JMt.png',
  'HDFC Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HDFC%20Mutual%20Fund-Y94FiLoR3TfEqut6ln7JvZNyODkTlU.png',
  'Helios Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Helios%20Mutual%20Fund-kEzjTlbwSlM2w7LD7J3gtjna7UwNHd.png',
  'ICICI Prudential Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ICICI%20Prudential%20Mutual%20Fund-HP6LkhqPM8y1YUz2XF9N7vLtNDICcy.webp',
  'JioBlackRock Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/JioBlackRock%20Mutual%20Fund-iS7hYWm5sNZAxFhd1nAlWtR9evQyBX.webp',
  'Mirae Asset Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mirae-asset-mutual-fund-logo-fI79pFnTFGQcZBdlw6oOF1KrSICPVw.jpg',
  'Motilal Oswal Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Motilal%20Oswal%20Mutual%20Fund-875yxtgvZTHvAeV85naqANllCkAzmv.png',
  'Nippon India Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nippon%20India%20Mutual%20Fund-ynZ1ILAOqpLg8Pgqx7De85guNzHkLE.webp',
  'Old Bridge Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Old-Bridge-PMS-Logo-iiiwGV4B6vdPuxq15ZJxypohiYIrt6.webp',
  'PPFAS Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PPFAS%20Mutual%20Fund-vf64NTQ5tyh1QZYdarGxqxTBzmEKCU.jpeg',
  'SBI Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/23401_sbi__w660__-Sh9N2F9hj90PRqWbdsYeEud7PmFpJo.webp',
  'Tata Mutual Fund': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tata%20Mutual%20Fund-MGeOwfazoQRMFO61V1zuIoxtvIM6Cf.webp',
}
const logo = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Kube%E2%82%B9Path-temp-Logo-jm04KRwcw6I2yoiBCswA8uxTikmwms.png'

function Logo() {
  return <a className="logo" href="#home" aria-label="Kube₹Path Investments — Home"><img src={logo} alt="Kube₹Path Investments" /></a>
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span aria-hidden="true" />{children}</p>
}

export function Header() {
  const headerNavigation = [...navigation]
  if (testimonialsPublished) {
    headerNavigation.splice(5, 0, ['Client Experiences', '#testimonials'])
  }
  return <SiteHeader logo={<Logo />} navigation={headerNavigation} />
}

export function Hero() {
  return <><section id="home" className="hero"><div className="hero-copy"><SectionLabel>Path to Prosperity</SectionLabel><h1>Make Your Money Work <em>Beyond Your Working Hours.</em></h1><div className="hero-rule" /><h2>Inclusive Wealth Creation</h2><p>We believe wealth creation should be accessible to everyone, irrespective of their profession, income level or stage of life.</p><p>At KuberPath Investments, we believe that no matter where you are in life, smart investing can help you achieve your dreams and prepare for life&apos;s uncertainties. Our purpose is to understand your aspirations, align investments with your goals, and help you make the most of your money.</p><a className="button-primary" href="#contact">Connect With Us <ArrowRight size={18} aria-hidden="true" /></a></div><div className="hero-visual"><HeroLightbox /><a className="hero-image-caption" href="#services"><span>PATH TO PROSPERITY</span><ArrowDownRight size={20} aria-hidden="true" /></a></div></section><div className="trust-strip" aria-label="Trust indicators"><div><span>AMFI Registration Number (ARN)</span><strong>357188</strong></div></div></>
}

export function About() {
  return <AboutJourney />
}

export function Services() {
  return <ServicesSection />
}

export function Audience() {
  return <section className="audience"><div className="audience-inner"><div><SectionLabel>Who We Serve</SectionLabel><h2>Every Financial<br /><em>Journey Matters.</em></h2><div className="prose audience-copy"><p>Whether you are taking your first step towards investing, building wealth, securing your family&apos;s future or planning your legacy, your financial aspirations are uniquely yours.</p><p>At KuberPath Investments, we aim to support you at every stage of your financial journey, irrespective of where you begin or where you aspire to be.</p></div></div><AudienceCarousel /></div></section>
}

export function WhyChooseUs() {
  return <WhyChooseUsSection />
}

export function Founder() {
  return <FounderSection />
}

export function Partners() {
  return <section id="partners" className="section partners"><div className="partners-top"><div><SectionLabel>Our Partners &amp; Associations</SectionLabel><h2>Partnering for<br /><em>Your Prosperity.</em></h2></div><p>Collaborating with established fund houses to bring you a diverse range of investment opportunities aligned with your financial aspirations.</p></div><h3>Fund Houses</h3><LogoCloudSwap logos={partners.map(name => ({ name, src: partnerLogos[name] }))} /></section>
}

export function Contact() {
  return <section id="contact" className="contact"><div className="section contact-inner"><div className="contact-details"><SectionLabel>Contact Us</SectionLabel><h2>Your Path to Prosperity <em>Begins Here.</em></h2><p className="contact-description">Connect with us to discuss your financial aspirations and take the next step in your investment journey.</p><address className="contact-list"><a href="tel:+919319980660" className="contact-item"><Phone size={20} aria-hidden="true" /><span><strong>Phone</strong><span>+91 93199 80660</span></span><ArrowRight className="contact-arrow" size={18} aria-hidden="true" /></a><a href="https://wa.me/919319980660" className="contact-item" target="_blank" rel="noopener noreferrer"><MessageSquareText size={20} aria-hidden="true" /><span><strong>WhatsApp</strong><span>Message us on WhatsApp</span></span><ArrowUpRight className="contact-arrow" size={18} aria-hidden="true" /></a><a href="mailto:pathkuber@gmail.com" className="contact-item"><Mail size={20} aria-hidden="true" /><span><strong>Email</strong><span>pathkuber@gmail.com</span></span><ArrowRight className="contact-arrow" size={18} aria-hidden="true" /></a><div className="contact-item"><MapPin size={20} aria-hidden="true" /><span><strong>Registered Office</strong><span>KuberPath Investments<br />A-531, Sector 19,<br />Noida, Uttar Pradesh, India</span></span></div></address></div><ConsultationForm /></div></section>
}

export function Footer() {
  return <footer className="footer"><div className="footer-main"><div><Logo /><p>Path to Prosperity</p></div><div><h2>Quick Links</h2><nav aria-label="Footer navigation">{navigation.slice(1).map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav></div><div><h2>Regulatory Information</h2><p>Registered Business Name: KuberPath Investments</p><p>AMFI Registration Number: 357188</p></div></div><div className="footer-bottom"><p><strong>Risk Disclaimer</strong><br />Mutual Fund investments are subject to market risks, read all scheme related documents carefully.</p><p>© KuberPath Investments. All rights reserved.</p></div></footer>
}
