import { ConsumerBenefitsGrid } from './consumer-benefits-grid'
import { BookOpen, Gift, Handshake, MessagesSquare, Network, Route, Scale, Scan, Sprout, UsersRound, Wallet } from 'lucide-react'
import { consumerBenefits, transparencyCommitments, transparencyDisclosure, type ConsumerBenefit, type TransparencyCommitment } from '@/lib/data/why-choose-us'
import { TransparencyIllustration } from './transparency-illustration'
import styles from './why-choose-us.module.css'

const benefitIcons = { sprout: Sprout, book: BookOpen, picture: Scan, route: Route, conversation: MessagesSquare, connection: UsersRound }
const commitmentIcons = { balance: Scale, ownership: Network, gift: Gift, agreement: Handshake }

export function ConsumerBenefitItem({ benefit, index }: { benefit: ConsumerBenefit; index: number }) {
  const Icon = benefitIcons[benefit.icon]
  return <article className={styles.benefit}>
    <div className={styles.benefitMeta}><Icon size={23} strokeWidth={1.4} aria-hidden="true" /><span>{String(index + 1).padStart(2, '0')}</span></div>
    <h3>{benefit.title}</h3><p>{benefit.body}</p>
  </article>
}

export function TransparencyCommitmentItem({ commitment }: { commitment: TransparencyCommitment }) {
  const Icon = commitmentIcons[commitment.icon]
  return <article className={styles.commitment}><Icon size={22} strokeWidth={1.4} aria-hidden="true" /><div><h3>{commitment.title}</h3><p>{commitment.body}</p></div></article>
}

export function TransparencySection() {
  return <section className={styles.transparency} aria-labelledby="transparency-heading">
    <div className={styles.introduction}>
      <div><p className={styles.label}><span aria-hidden="true" />OUR COMMITMENT TO TRANSPARENCY</p><h2 id="transparency-heading">Your Money. Your Trust.<br /><em>Nothing Hidden.</em></h2><p className={styles.introCopy}>{transparencyDisclosure.introduction}</p></div>
      <TransparencyIllustration />
    </div>
    <div className={styles.compensation}><Wallet size={27} strokeWidth={1.4} aria-hidden="true" /><div><h3>How We Earn</h3><p>{transparencyDisclosure.compensation}</p></div></div>
    <div className={styles.commitments}>{transparencyCommitments.map(commitment => <TransparencyCommitmentItem key={commitment.id} commitment={commitment} />)}</div>
    <p className={styles.closing}>{transparencyDisclosure.closing}</p>
  </section>
}

export function WhyChooseUsSection() {
  return <section id="why" className={`section ${styles.section}`} aria-labelledby="why-heading">
    <header><p className="section-label"><span aria-hidden="true" />WHY CHOOSE US</p><h2 id="why-heading">Your Prosperity. Our Priority.</h2></header>
    <ConsumerBenefitsGrid>{consumerBenefits.map((benefit, index) => <ConsumerBenefitItem key={benefit.id} benefit={benefit} index={index} />)}</ConsumerBenefitsGrid>
    <TransparencySection />
  </section>
}
