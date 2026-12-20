'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Testimonial } from '@/lib/data/testimonials'
import styles from './testimonials.module.css'

export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null)
  const activeItem = items[active]

  useEffect(() => {
    if (items.length < 2) return
    const image = new Image()
    image.src = items[(active + 1) % items.length].image
  }, [active, items])

  if (!activeItem) return null

  function select(index: number) {
    const next = ((index % items.length) + items.length) % items.length
    if (next === active) return
    setActive(next)
    setAnnouncement(`Testimonial ${next + 1} of ${items.length}: ${items[next].name}. ${items[next].theme ?? ''}`)
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowRight') { event.preventDefault(); select(active + 1) }
    if (event.key === 'ArrowLeft') { event.preventDefault(); select(active - 1) }
    if (event.key === 'Home') { event.preventDefault(); select(0) }
    if (event.key === 'End') { event.preventDefault(); select(items.length - 1) }
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const start = swipe.current
    swipe.current = null
    if (!start || start.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5) select(active + (dx < 0 ? 1 : -1))
  }

  return <section id="testimonials" className={styles.section} aria-labelledby="testimonials-heading">
    <div className={`section ${styles.layout}`} role="region" aria-roledescription="carousel" aria-label="Client experiences" tabIndex={0} onKeyDown={onKeyDown}
      onPointerDown={event => {
        if (event.pointerType !== 'touch' || (event.target as HTMLElement).closest('button')) return
        swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
      }} onPointerUp={onPointerUp} onPointerCancel={() => { swipe.current = null }}>
      <header className={styles.heading}><p className="section-label"><span aria-hidden="true" />CLIENT EXPERIENCES</p><h2 id="testimonials-heading">Every Journey Has a Story.</h2></header>
      <div className={styles.arrows} role="group" aria-label="Testimonial navigation">
        <button type="button" onClick={() => select(active - 1)} aria-label="Previous testimonial" disabled={items.length < 2}><ArrowLeft size={21} strokeWidth={1.5} aria-hidden="true" /></button>
        <button type="button" onClick={() => select(active + 1)} aria-label="Next testimonial" disabled={items.length < 2}><ArrowRight size={21} strokeWidth={1.5} aria-hidden="true" /></button>
      </div>
      <div className={styles.indicators} role="group" aria-label="Choose a testimonial">
        {items.map((item, index) => <button key={item.id} type="button" aria-label={`Show testimonial ${index + 1} of ${items.length}: ${item.name}`} aria-current={index === active ? 'true' : undefined} onClick={() => select(index)}><span aria-hidden="true" /></button>)}
      </div>
      <div className={styles.portraits}>
        {items.map((item, index) => <img key={item.id} src={item.image} alt={item.imageAlt} width={900} height={900} loading="lazy" decoding="async" draggable={false} style={{ objectPosition: item.objectPosition }} data-active={index === active} aria-hidden={index !== active} />)}
      </div>
      <div className={styles.stories}>
        {items.map((item, index) => <figure key={item.id} className={styles.story} data-active={index === active} aria-hidden={index !== active}>
          {item.theme && <p className={styles.theme}>{item.theme}</p>}
          <blockquote><p>“{item.quote}”</p></blockquote>
          <figcaption><cite>{item.name}</cite>{item.designation && <p>{item.designation}</p>}</figcaption>
        </figure>)}
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</p>
    </div>
  </section>
}
