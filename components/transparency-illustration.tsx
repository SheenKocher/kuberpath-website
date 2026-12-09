'use client'

import { useEffect, useRef } from 'react'
import styles from './why-choose-us.module.css'

export function TransparencyIllustration() {
  const drawing = useRef<SVGSVGElement>(null)
  const replay = useRef<(() => void) | null>(null)

  useEffect(() => {
    const svg = drawing.current
    if (!svg) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const hover = matchMedia('(hover: hover) and (pointer: fine)')
    let entered = false
    let active = false
    let disposed = false
    let animations: Animation[] = []
    const play = (fast: boolean) => {
      if (active || reduced.matches || !svg.animate) return
      active = true
      animations = [...svg.querySelectorAll<SVGPathElement>('path[data-step]')].map(path => path.animate([
        { strokeDasharray: '1 1', strokeDashoffset: 1 },
        { strokeDasharray: '1 1', strokeDashoffset: 0 },
      ], { duration: fast ? 480 : 700, delay: Number(path.dataset.step) * (fast ? 420 : 680), easing: 'ease-in-out', fill: 'backwards' }))
      Promise.allSettled(animations.map(animation => animation.finished)).then(() => { if (!disposed) active = false })
    }
    replay.current = () => { if (entered && hover.matches) play(true) }
    const stop = () => { if (reduced.matches) animations.forEach(animation => animation.cancel()) }
    reduced.addEventListener('change', stop)
    const section = svg.closest('section')
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        entered = true
        observer?.disconnect()
        play(false)
      }
    }, { threshold: 0.15 })
    if (section) observer?.observe(section)
    return () => {
      disposed = true
      observer?.disconnect()
      animations.forEach(animation => animation.cancel())
      reduced.removeEventListener('change', stop)
      replay.current = null
    }
  }, [])

  return <svg ref={drawing} className={styles.illustration} viewBox="0 0 260 230" fill="none" stroke="#F8F6EF" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" onPointerEnter={event => { if (event.pointerType === 'mouse') replay.current?.() }}>
    <path data-step="0" pathLength="1" d="M36 206V105a94 94 0 0 1 188 0v101M43 206V105a87 87 0 0 1 174 0v101" opacity=".5" />
    <path data-step="0" pathLength="1" d="M27 207h206M32 213h196" stroke="#BA9860" />
    <path data-step="1" pathLength="1" d="M130 85v101m-4-96v96m8-96v96M108 192h44l9 8H99l9-8Zm22-118a5 5 0 1 1 0 10 5 5 0 0 1 0-10ZM66 101h128M75 96c19 0 31-6 45-8m20 0c14 2 26 8 45 8M78 102l-20 48h40l-20-48Zm104 0-20 48h40l-20-48ZM58 150c4 18 36 18 40 0m64 0c4 18 36 18 40 0" />
    <path data-step="2" pathLength="1" d="M119 38h23m-23 7h23m-18-7c17 0 17 17-5 17l18 16" stroke="#BA9860" />
    <path data-step="3" pathLength="1" d="M130 165c-4-4-13-9-13-16a7 7 0 0 1 13-2 7 7 0 0 1 13 2c0 7-9 12-13 16Z" stroke="#BA9860" />
  </svg>
}
