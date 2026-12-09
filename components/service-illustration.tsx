'use client'

import { useEffect, useRef } from 'react'
import type { ServiceCategory } from '@/lib/data/services'
import { BuildingDreamsIllustration } from './service-illustrations/BuildingDreamsIllustration'
import { SafeguardingHappinessIllustration } from './service-illustrations/SafeguardingHappinessIllustration'
import { PreservingLegacyIllustration } from './service-illustrations/PreservingLegacyIllustration'
import styles from './service-illustrations/illustrations.module.css'

const illustrations = {
  growth: BuildingDreamsIllustration,
  protection: SafeguardingHappinessIllustration,
  legacy: PreservingLegacyIllustration,
}
const entranceStagger = { growth: 0, protection: 120, legacy: 240 }

export function ServiceIllustration({ kind, className }: { kind: ServiceCategory['illustration']; className?: string }) {
  const area = useRef<HTMLDivElement>(null)
  const replay = useRef<(() => void) | null>(null)
  const Illustration = illustrations[kind]

  useEffect(() => {
    const element = area.current
    if (!element) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)')
    let entered = false
    let playing = false
    let disposed = false
    let animations: Animation[] = []

    function play(isHover: boolean) {
      if (!element || playing || reducedMotion.matches || !element.animate) return
      playing = true
      // All artwork is visible by default. Animation fills only its own delay
      // and duration, leaving the original complete SVG intact afterwards.
      animations = [...element.querySelectorAll<SVGPathElement>('path[data-step]')].map(path => {
        const step = Number(path.dataset.step)
        const frames: Keyframe[] = [
          { strokeDasharray: '1 1', strokeDashoffset: '1', ...(path.dataset.reveal ? { opacity: 0 } : {}) },
          { strokeDasharray: '1 1', strokeDashoffset: '0', ...(path.dataset.reveal ? { opacity: 1 } : {}) },
        ]
        return path.animate(frames, {
          duration: isHover ? 480 : 660,
          delay: step * (isHover ? 350 : 510) + (isHover ? 0 : entranceStagger[kind]),
          easing: 'ease-in-out', fill: 'backwards', iterations: 1,
        })
      })
      Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
        if (!disposed) playing = false
      })
    }

    replay.current = () => { if (entered && hover.matches) play(true) }
    const stopForReducedMotion = () => {
      if (reducedMotion.matches) animations.forEach(animation => animation.cancel())
    }
    reducedMotion.addEventListener('change', stopForReducedMotion)
    const section = element.closest('section')
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.25)) {
        entered = true
        observer?.disconnect()
        play(false)
      }
    }, { threshold: 0.25 })
    if (section && observer) observer.observe(section)
    return () => {
      disposed = true
      observer?.disconnect()
      animations.forEach(animation => animation.cancel())
      reducedMotion.removeEventListener('change', stopForReducedMotion)
      replay.current = null
    }
  }, [kind])

  return <div ref={area} className={`${className ?? ''} ${styles.artwork}`} onPointerEnter={event => {
    if (event.pointerType === 'mouse') replay.current?.()
  }}><Illustration /></div>
}
