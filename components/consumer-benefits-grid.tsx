'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './why-choose-us.module.css'

/** Animate only the benefit cards; server-rendered content stays visible by default. */
export function ConsumerBenefitsGrid({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = grid.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animations: Animation[] = []
    const stop = () => {
      if (reducedMotion.matches) animations.forEach(animation => animation.cancel())
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      if (reducedMotion.matches) return
      animations = Array.from(element.children).flatMap((card, index) => {
        if (typeof card.animate !== 'function') return []
        // Individual translate leaves the CSS hover transform independent.
        return [card.animate([
          { opacity: 0, translate: '0 8px' },
          { opacity: 1, translate: '0 0' },
        ], { duration: 500, delay: index * 75, easing: 'ease-out', fill: 'backwards' })]
      })
    }, { threshold: 0.1 })
    observer.observe(element.closest('section') ?? element)
    reducedMotion.addEventListener('change', stop)
    return () => {
      observer.disconnect()
      animations.forEach(animation => animation.cancel())
      reducedMotion.removeEventListener('change', stop)
    }
  }, [])

  return <div ref={grid} className={styles.benefits}>{children}</div>
}
