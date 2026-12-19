import { CopyContactDetail } from '@/components/connect/copy-contact-detail'
import type { Metadata } from 'next'
import { ArrowUpRight, BookUser, Building2, Globe, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sprout } from 'lucide-react'
import { businessContact as contact, contactLinks } from '@/lib/data/business-contact'
import { SharingTools } from '@/components/connect/sharing-tools'
import styles from '@/components/connect/connect-card.module.css'

const title = `${contact.name} | ${contact.brand}`
const image = { url: new URL(contact.previewImage, contact.website).href, width: 1200, height: 630, alt: `${contact.name}, ${contact.designation} of ${contact.brand}` }
export const metadata: Metadata = {
  title, description: contact.metadataDescription,
  alternates: { canonical: contact.canonicalUrl },
  openGraph: { title, description: contact.metadataDescription, url: contact.canonicalUrl, type: 'website', siteName: contact.brand, images: [image] },
  twitter: { card: 'summary_large_image', title, description: contact.metadataDescription, images: [image] },
}

const quickActions = [
  { label: 'Call', href: contactLinks.call, icon: Phone },
  { label: 'WhatsApp', href: contactLinks.whatsapp, icon: MessageCircle },
  { label: 'Email', href: contactLinks.email, icon: Mail },
  { label: 'Website', href: contact.website, icon: Globe },
]
const services = [
  { label: 'Investment Solutions', href: '/#services-build', icon: Sprout },
  { label: 'Insurance & Protection', href: '/#services-protect', icon: ShieldCheck },
  { label: 'Estate & Business Solutions', href: '/#services-preserve', icon: Building2 },
]

export default function ConnectPage() {
  return <main className={styles.page}>
    <article className={styles.card} aria-labelledby="contact-name">
      <header className={styles.header}>
        <svg className={styles.path} viewBox="0 0 480 180" fill="none" aria-hidden="true"><path d="M-20 164C82 90 42 25 175 57S315 158 386 63 471 32 510 4" /><path d="M-20 174C82 100 42 35 175 67S315 168 386 73 471 42 510 14" /></svg>
        <a className={styles.logo} href={contact.website} aria-label={`${contact.brand} home`}><img src={contact.logo} width={2172} height={724} alt={contact.visualBrand} fetchPriority="high" /></a>
        <p>{contact.tagline}</p>
      </header>
      <div className={styles.body}>
        <div className={styles.profile}>
          <img className={styles.portrait} src={contact.portrait} width={400} height={407} alt={`${contact.name}, ${contact.designation} of ${contact.brand}`} fetchPriority="high" />
          <h1 id="contact-name">{contact.name}</h1>
          <p className={styles.designation}>{contact.designation}</p>
          <p className={styles.registration}>{contact.businessDesignation}</p>
          <p className={styles.arn}>ARN-{contact.arn}</p>
          <p className={styles.introduction}>{contact.introduction}</p>
        </div>
        <a className={styles.primaryButton} href="/connect/contact" download={contact.vcardFilename}><BookUser size={20} aria-hidden="true" />Save My Contact</a>
        <nav className={styles.quickActions} aria-label="Contact Apoorva">
          {quickActions.map(({ label, href, icon: Icon }) => <a key={label} href={href}><span><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>{label}</a>)}
        </nav>
        <section className={styles.services} aria-labelledby="connect-services"><h2 id="connect-services">How We Can Help</h2>
          {services.map(({ label, href, icon: Icon }) => <a key={label} href={href}><Icon size={20} strokeWidth={1.5} aria-hidden="true" /><span>{label}</span><ArrowUpRight size={17} aria-hidden="true" /></a>)}
        </section>
        <address className={styles.contactInfo}>
          <div className={styles.contactRow}><a href={contactLinks.call}><Phone size={18} aria-hidden="true" /><span>{contact.displayPhone}</span></a><CopyContactDetail value={contact.displayPhone} label="phone number" /></div>
          <a href={contactLinks.email}><Mail size={18} aria-hidden="true" /><span>{contact.email}</span></a>
          <a href={contact.website}><Globe size={18} aria-hidden="true" /><span>{new URL(contact.website).hostname}</span></a>
          <div className={styles.contactRow}><a href={contactLinks.maps} target="_blank" rel="noopener noreferrer"><MapPin size={18} aria-hidden="true" /><span>{contact.address.display}</span></a><CopyContactDetail value={contact.address.full} label="office address" /></div>
        </address>
        <SharingTools />
      </div>
      <footer className={styles.footer}><p>{contact.disclaimer}</p></footer>
    </article>
  </main>
}
