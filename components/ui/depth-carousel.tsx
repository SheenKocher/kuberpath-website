'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { gsap } from 'gsap'
import styles from './depth-carousel.module.css'

export type DepthCarouselItem = { image: string; alt: string; label: string }

type DepthCarouselProps = {
  items: DepthCarouselItem[]
  activeIndex: number
  onChange: (index: number, item: DepthCarouselItem) => void
}

const CARD_WIDTH = 440
const CARD_HEIGHT = 293
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

export function DepthCarousel({ items, activeIndex, onChange }: DepthCarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const rotationStoppedRef = useRef(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const positionRef = useRef(0)
  const focusedRef = useRef(activeIndex)
  const scaleRef = useRef(1)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const reducedMotionRef = useRef(false)
  const dragRef = useRef<{ x: number; start: number; lastX: number; lastTime: number; velocity: number; moved: boolean; id: number } | null>(null)
  const suppressClickRef = useRef(false)
  const count = items.length

  const layout = useCallback((position: number) => {
    cardRefs.current.forEach((card, index) => {
      if (!card || !count) return
      let distance = ((index - position) % count + count) % count
      if (distance > count / 2) distance -= count
      const back = Math.max(0, distance)
      const visible = Math.abs(distance) <= 4.5
      const opacity = visible ? (distance < 0 ? Math.max(0, 1 + distance) : 1) : 0
      card.style.transform = `translate(-50%, -50%) scale(${scaleRef.current}) translateX(${(75 * distance).toFixed(2)}px) translateZ(${(-170 * distance).toFixed(2)}px) rotateY(${(12 * clamp(distance, 0, 1)).toFixed(3)}deg)`
      card.style.opacity = String(opacity)
      card.style.filter = `brightness(${Math.max(0.6, 1 - back * 0.1)}) blur(${Math.min(1, back / 4).toFixed(2)}px)`
      card.style.zIndex = String(Math.round(2000 - distance * 20))
      card.style.pointerEvents = visible && opacity > 0.05 ? 'auto' : 'none'
    })
  }, [count])

  const moveTo = useCallback((index: number, animate = true) => {
    if (!count) return
    const normalized = ((index % count) + count) % count
    let delta = ((normalized - positionRef.current) % count + count) % count
    if (delta > count / 2) delta -= count
    tweenRef.current?.kill()
    const proxy = { position: positionRef.current }
    tweenRef.current = gsap.to(proxy, {
      position: positionRef.current + delta,
      duration: animate && !reducedMotionRef.current ? 0.7 : 0,
      ease: 'power3.out',
      onUpdate: () => { positionRef.current = proxy.position; layout(proxy.position) },
      onComplete: () => { positionRef.current = ((proxy.position % count) + count) % count; layout(positionRef.current) },
    })
  }, [count, layout])

  const select = useCallback((index: number) => {
    if (!count) return
    const normalized = ((index % count) + count) % count
    focusedRef.current = normalized
    moveTo(normalized)
    onChange(normalized, items[normalized])
  }, [count, items, moveTo, onChange])

  useEffect(() => {
    focusedRef.current = activeIndex
    moveTo(activeIndex)
  }, [activeIndex, moveTo])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new ResizeObserver(([entry]) => {
      scaleRef.current = Math.min(1, entry.contentRect.width / (CARD_WIDTH + 150))
      layout(positionRef.current)
    })
    observer.observe(root)
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => { reducedMotionRef.current = media.matches; setReducedMotion(media.matches) }
    updateMotion()
    media.addEventListener('change', updateMotion)
    layout(positionRef.current)
    return () => { observer.disconnect(); media.removeEventListener('change', updateMotion); tweenRef.current?.kill() }
  }, [layout])

  useEffect(() => {
    if (reducedMotion || count < 2) return
    const timer = window.setInterval(() => {
      const root = rootRef.current
      if (!root || rotationStoppedRef.current || document.hidden || root.matches(':hover') || root.contains(document.activeElement) || dragRef.current) return
      const bounds = root.getBoundingClientRect()
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return
      select(focusedRef.current + 1)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [activeIndex, count, reducedMotion, select])

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (count < 2 || event.button !== 0) return
    tweenRef.current?.kill()
    dragRef.current = { x: event.clientX, start: positionRef.current, lastX: event.clientX, lastTime: performance.now(), velocity: 0, moved: false, id: event.pointerId }
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || event.pointerId !== drag.id) return
    const dx = event.clientX - drag.x
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; event.currentTarget.setPointerCapture(drag.id) }
    if (!drag.moved) return
    const now = performance.now()
    drag.velocity = (event.clientX - drag.lastX) / Math.max(now - drag.lastTime, 1)
    drag.lastX = event.clientX
    drag.lastTime = now
    positionRef.current = drag.start - dx / Math.max(CARD_WIDTH * 0.55 * scaleRef.current, 40)
    layout(positionRef.current)
  }
  const onPointerEnd = () => {
    const drag = dragRef.current
    dragRef.current = null
    if (!drag?.moved) return
    suppressClickRef.current = true
    const projected = positionRef.current - drag.velocity * 180 / Math.max(CARD_WIDTH * 0.55 * scaleRef.current, 40)
    select(Math.round(projected))
    window.setTimeout(() => { suppressClickRef.current = false }, 0)
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    select(focusedRef.current + (event.key === 'ArrowLeft' ? -1 : 1))
  }

  if (!count) return null
  return (
    <div ref={rootRef} className={styles.carousel} role="group" aria-roledescription="carousel" aria-label="Who we serve illustrations. Automatic rotation stops when you interact with the carousel." tabIndex={0} onKeyDown={onKeyDown} onFocusCapture={() => { rotationStoppedRef.current = true }} onPointerDownCapture={() => { rotationStoppedRef.current = true }}>
      <div className={styles.stage} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd}>
        {items.map((item, index) => (
          <div key={item.image} ref={element => { cardRefs.current[index] = element }} className={styles.card} style={{ width: CARD_WIDTH, height: CARD_HEIGHT }} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}: ${item.label}`} aria-hidden={index !== activeIndex} onClick={() => { if (!suppressClickRef.current) select(index) }}>
            <img src={item.image} alt={item.alt} draggable={false} />
          </div>
        ))}
      </div>
      {count > 1 && <div className={styles.navigation}>
        <button type="button" className={styles.arrow} aria-label="Previous illustration" onClick={() => select(focusedRef.current - 1)}><ChevronLeft size={20} aria-hidden="true" /></button>
        <div className={styles.indicators} aria-label="Choose an illustration">
          {items.map((item, index) => <button key={item.image} type="button" className={styles.indicator} aria-label={`Show ${item.label}`} aria-current={index === activeIndex ? 'true' : undefined} onClick={() => select(index)}><span /></button>)}
        </div>
        <button type="button" className={styles.arrow} aria-label="Next illustration" onClick={() => select(focusedRef.current + 1)}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>}
    </div>
  )
}
