'use client'

import * as React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import styles from './logo-clouds.module.css'

export type LogoEntry = {
  name: string
  src?: string
  id?: string
}

export type LogoCloudSwapProps = {
  logos: LogoEntry[]
  interval?: number
  stagger?: number
  className?: string
}

const WIPE_DURATION = 0.92
const WIPE_TIMES = [0, 0.4, 1]

function LogoItem({ logo, index, isWaving, stagger, totalCount, onDone, reducedMotion }: {
  logo: LogoEntry
  index: number
  isWaving: boolean
  stagger: number
  totalCount: number
  onDone: () => void
  reducedMotion: boolean | null
}) {
  return (
    <motion.div
      role="listitem"
      className={styles.item}
      animate={isWaving ? {
        clipPath: ['inset(0 0% 0 0)', 'inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
        filter: ['blur(0px)', 'blur(8px)', 'blur(0px)'],
        opacity: [1, 0.2, 1],
      } : { clipPath: 'inset(0 0% 0 0)', filter: 'blur(0px)', opacity: 1 }}
      transition={isWaving ? {
        clipPath: { duration: WIPE_DURATION, times: WIPE_TIMES, ease: ['easeIn', [0.16, 1, 0.3, 1]], delay: index * stagger },
        filter: { duration: WIPE_DURATION * 0.9, times: WIPE_TIMES, ease: 'easeInOut', delay: index * stagger },
        opacity: { duration: WIPE_DURATION * 0.85, times: WIPE_TIMES, ease: 'easeInOut', delay: index * stagger },
      } : { duration: 0.3, ease: 'easeOut' }}
      onAnimationComplete={() => { if (isWaving && index === totalCount - 1) onDone() }}
      whileHover={reducedMotion ? undefined : { scale: 1.07, opacity: 1, filter: 'blur(0px)', transition: { type: 'spring', stiffness: 340, damping: 24 } }}
    >
      <span className={cn(styles.logoFrame, !logo.src && styles.placeholder)}>
        {logo.src ? <img src={logo.src} alt={`${logo.name} logo`} /> : <span>Logo pending</span>}
      </span>
      <span className={styles.name}>{logo.name}</span>
    </motion.div>
  )
}

export default function LogoCloudSwap({ logos, interval = 3200, stagger = 0.11, className }: LogoCloudSwapProps) {
  const [waving, setWaving] = React.useState(false)
  const reducedMotion = useReducedMotion()

  React.useEffect(() => {
    if (reducedMotion || logos.length === 0) {
      setWaving(false)
      return
    }
    const id = window.setInterval(() => setWaving(true), Math.max(interval, WIPE_DURATION * 1000 + logos.length * stagger * 1000 + 100))
    return () => window.clearInterval(id)
  }, [interval, stagger, logos.length, reducedMotion])

  return (
    <div className={cn(styles.cloud, className)} role="list" aria-label="Fund houses">
      {logos.map((logo, index) => <LogoItem key={logo.id ?? logo.name} logo={logo} index={index} isWaving={waving && !reducedMotion} stagger={stagger} totalCount={logos.length} onDone={() => setWaving(false)} reducedMotion={reducedMotion} />)}
    </div>
  )
}
