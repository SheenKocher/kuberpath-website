'use client'

import { ArrowRight, X } from 'lucide-react'
import { FounderLinkedIn } from '@/components/founder-linkedin'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import styles from './founder-section.module.css'

const qualifications = [
  '25 years of experience with a global financial services organisation',
  'MBA in Finance',
  'NISM Certified Distributer',
  'Project Management Professional (PMP)',
  'Advanced Technology Management',
]

export function FounderProfile() {
  return (
    <Sheet>
      <SheetTrigger className={styles.trigger}>Know More About Me <ArrowRight size={18} aria-hidden="true" /></SheetTrigger>
      <SheetContent side="right" showCloseButton={false} className={styles.sheet}>
        <SheetClose className={styles.close} aria-label="Close founder profile"><X size={20} aria-hidden="true" /></SheetClose>
        <div className={styles.sheetScroll}>
          <header className={styles.sheetHeader}>
            <p className={styles.sheetEyebrow}>Meet the Founder</p>
            <div className={styles.sheetIdentityRow}>
              <div className={styles.sheetIdentity}>
                <SheetTitle className={styles.sheetTitle}>Apoorva Kocher</SheetTitle>
                <SheetDescription className={styles.sheetSubtitle}>Founder, KuberPath Investments</SheetDescription>
              </div>
              <FounderLinkedIn />
            </div>
          </header>
          <div className={styles.sheetContent}>
            <section>
              <h3>Professional Background</h3>
              <p>An MBA in Finance, with professional credentials spanning financial markets, project management, cloud technology and advanced technology management, she believes in leveraging knowledge and innovation to make investing simpler and more accessible.</p>
            </section>
            <section>
              <h3>Expertise &amp; Qualifications</h3>
              <ul className={styles.qualifications}>{qualifications.map(item => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h3>My Philosophy</h3>
              <p>Her philosophy is deeply rooted in trust, personalisation and long-term relationships. She believes that understanding people&apos;s unique circumstances and aspirations is the starting point of every meaningful financial journey.</p>
              <p>Through KuberPath Investments, she aims to combine professional expertise with a human-centric approach, helping individuals navigate their own path to prosperity.</p>
            </section>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
