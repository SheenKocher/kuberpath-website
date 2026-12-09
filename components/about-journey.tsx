'use client'

import { type CSSProperties, useState } from 'react'
import { ArrowRight, Fingerprint, Handshake, Lightbulb, ShieldCheck } from 'lucide-react'
import styles from './about-journey.module.css'

const milestones = [
  {
    label: 'Personalised Investing',
    icon: Fingerprint,
    heading: 'Your journey is unique.\nYour investments should be too.',
    paragraphs: [
      "What are you working towards? Your first home, your children's education, a comfortable retirement or something entirely different?",
      'We take the time to understand your aspirations, financial circumstances and comfort with risk, helping you explore investments that align with what matters most to you.',
    ],
  },
  {
    label: 'Trust & Integrity',
    icon: ShieldCheck,
    heading: "Let's start with understanding you.",
    paragraphs: [
      "Investing is about more than choosing financial products. It's about feeling comfortable with the decisions you make and the people you work with.",
      'We believe in putting your needs first, communicating openly and building relationships grounded in trust and integrity.',
    ],
  },
  {
    label: 'Knowledge & Innovation',
    icon: Lightbulb,
    heading: "Investing doesn't have to be complicated.",
    paragraphs: [
      'Financial decisions can sometimes feel overwhelming. We want to make that experience simpler for you.',
      'By bringing together professional experience, financial knowledge and technology, we help you better understand your investment choices and make informed decisions.',
    ],
  },
  {
    label: 'Long-term Partnership',
    icon: Handshake,
    heading: "We're here for the journey, not just the beginning.",
    paragraphs: [
      'Life changes, and so do your financial priorities. What matters to you today may be different tomorrow.',
      'Our commitment goes beyond your initial investment. We aspire to build a lasting relationship and support you as you navigate different stages of your financial journey.',
    ],
  },
]

const pathWidth = 400
const pathHeight = 450
const journeyPath = 'M 65 399 Q 74 380 92 364 C 6 324 59 283 117 268 C 139 249 226 230 193 199 Q 181 185 168 172 C 183 133 274 144 251 103 Q 241 89 224 77'

// Progress values are cumulative lengths along the path, not its vertical positions.
const journeyStops = [
  { x: 92, y: 364, progress: 0.08595 },
  { x: 117, y: 268, progress: 0.39245 },
  { x: 168, y: 172, progress: 0.69317 },
  { x: 224, y: 77, progress: 1 },
]

function JourneyMap({ active, onSelect }: { active: number; onSelect: (index: number) => void }) {
  return (
    <div className={styles.journey} role="group" aria-label="Explore our investment philosophy">
      <div className={styles.botanical} aria-hidden="true" />
      <svg className={styles.route} viewBox={`0 0 ${pathWidth} ${pathHeight}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className={styles.pathTrack} d={journeyPath} />
        <path
          className={styles.pathProgress}
          d={journeyPath}
          pathLength="1"
          strokeDasharray="1 1"
          style={{ strokeDashoffset: 1 - journeyStops[active].progress }}
        />
      </svg>
      {milestones.map(({ label, icon: Icon }, index) => {
        const { x, y } = journeyStops[index]
        const position = { '--stop-x': `${x / pathWidth * 100}%`, '--stop-y': `${y / pathHeight * 100}%` } as CSSProperties

        return (
          <button
            key={label}
            type="button"
            className={styles.milestone}
            style={position}
            aria-pressed={active === index}
            aria-controls="about-journey-panel"
            onClick={() => onSelect(index)}
          >
            <span className={styles.marker} aria-hidden="true"><Icon size={24} strokeWidth={1.65} /></span>
            <span className={styles.milestoneLabel}>{label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function AboutJourney() {
  const [active, setActive] = useState(0)
  const selected = milestones[active]
  const next = (active + 1) % milestones.length

  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <header className={styles.intro}>
        <div>
          <p className="section-label"><span aria-hidden="true" />ABOUT US</p>
          <h2 id="about-title">Your Goals.<br /><em>Our Purpose.</em></h2>
        </div>
        <p className={styles.lede}>Welcome to KuberPath Investments, a mutual fund distribution business that believes your financial journey should be as unique as you are.</p>
      </header>

      <div className={styles.explorer}>
        <JourneyMap active={active} onSelect={setActive} />

        <article id="about-journey-panel" className={styles.content} aria-labelledby={`about-journey-heading-${active}`}>
          <p className="sr-only" role="status">{selected.label}: {selected.heading}</p>
          <div className={styles.storyStage}>
            {milestones.map((milestone, index) => (
              <div
                key={milestone.label}
                className={styles.story}
                data-active={active === index}
                aria-hidden={active !== index}
              >
                <p className={styles.contentMeta}>{String(index + 1).padStart(2, '0')} — {milestone.label}</p>
                <h3 id={`about-journey-heading-${index}`}>{milestone.heading}</h3>
                <div className={styles.contentDivider} aria-hidden="true" />
                <div className={styles.paragraphs}>
                  {milestone.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </div>
            ))}
          </div>
          <button type="button" className={styles.exploreNext} aria-controls="about-journey-panel" onClick={() => setActive(next)}>
            <span className={styles.nextLabels}>{milestones.map((milestone, index) => (
              <span key={milestone.label} className={styles.nextLabel} data-active={next === index} aria-hidden={next !== index}>Explore: {milestone.label}</span>
            ))}</span>
            <ArrowRight size={20} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </article>
      </div>
    </section>
  )
}
