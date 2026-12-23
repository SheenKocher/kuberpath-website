import { ArrowUpRight } from 'lucide-react'
import { businessContact } from '@/lib/data/business-contact'
import styles from './founder-linkedin.module.css'

export function FounderLinkedIn() {
  return <a className={styles.link} href={businessContact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Connect on LinkedIn with Apoorva Kocher (opens in a new tab)">
    <LinkedInIcon />
    <span>Connect on LinkedIn</span>
    <ArrowUpRight size={16} aria-hidden="true" />
  </a>
}

export function LinkedInIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96C2 21.32 2.69 22 3.55 22h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.53 2.8-1.53 3 0 3.57 1.98 3.57 4.55v5.23Z" />
    </svg>
}
