import { FounderLinkedIn } from '@/components/founder-linkedin'
import Image from 'next/image'
import { FounderProfile } from '@/components/founder-profile'
import styles from './founder-section.module.css'

export function FounderSection() {
  return (
    <section id="founder" className={styles.founder}>
      <div className={`section ${styles.container}`}>
        <div className={styles.layout}>
          <div className={styles.portraitColumn}>
            <figure className={styles.portrait}>
              <div className={styles.portraitFrame}>
                <div className={styles.portraitImage}>
                  <Image src="/images/apoorva-kocher.png" alt="Apoorva Kocher, founder of KuberPath Investments" width={1243} height={1266} sizes="(max-width: 700px) 80vw, (max-width: 1440px) 30vw, 410px" />
                </div>
              </div>
              <figcaption className={styles.caption}>
                <h3>Apoorva Kocher</h3>
                <p>Founder, KuberPath Investments</p>
                <div className={styles.socialLink}><FounderLinkedIn /></div>
              </figcaption>
            </figure>

          </div>
          <div className={styles.introduction}>
            <p className="section-label"><span aria-hidden="true" />Meet the Founder</p>
            <h2>The Vision Behind <em>KuberPath</em></h2>
            <div className={styles.copy}>
              <p>Drawing on 25 years of experience with a global financial services organisation, Apoorva Kocher brings together corporate experience, financial knowledge, technological expertise and an entrepreneurial mindset.</p>
              <p>She established KuberPath Investments with a clear vision — to make investment knowledge accessible to everyone and empower individuals to take informed steps towards their financial aspirations.</p>
            </div>
            <ul className={styles.highlights} aria-label="Key qualifications">
              <li>25 years of experience with a global financial services organisation</li>
              <li>MBA in Finance</li>
              <li>NISM Certified Distributer</li>
            </ul>
            <FounderProfile />
          </div>
        </div>
        <div className={styles.message}>
          <div className={styles.messageLabel}>Founder&apos;s Message</div>
          <blockquote>
            <p>“I believe financial knowledge and wealth creation should be accessible to everyone. At KuberPath Investments, trust comes before transactions, understanding comes before solutions, and your aspirations guide everything we do.</p>
            <p>Prosperity is a journey that everyone deserves to embark upon.”</p>
            <cite>— Apoorva Kocher</cite>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
