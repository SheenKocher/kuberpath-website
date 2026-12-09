'use client'

import { useRef, useState, type PointerEvent } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { Expand, Minus, Plus, RotateCcw, X } from 'lucide-react'
import styles from './hero-lightbox.module.css'

const source = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Financial%20Life%20Cycle%20Journey-tzND3F8wESl9tcKSZUjqaNNsPsypUs.png'
const description = 'Financial Life Cycle Planning: an illustrated path through education, work, raising a family, buying a home, and retirement.'
type View = { scale: number; x: number; y: number }
const initialView: View = { scale: 1, x: 0, y: 0 }

export function HeroLightbox() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState(initialView)
  const current = useRef(initialView)
  const frame = useRef<HTMLDivElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())

  function update(next: View) {
    const scale = Math.min(4, Math.max(1, next.scale))
    const width = frame.current?.clientWidth ?? 0
    const height = frame.current?.clientHeight ?? 0
    const limitX = width * (scale - 1) / 2
    const limitY = height * (scale - 1) / 2
    current.current = { scale, x: Math.max(-limitX, Math.min(limitX, next.x)), y: Math.max(-limitY, Math.min(limitY, next.y)) }
    setView(current.current)
  }

  function zoom(scale: number) {
    update({ ...current.current, scale })
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return
    const before = [...pointers.current.values()]
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    const after = [...pointers.current.values()]
    if (before.length === 2) {
      const distance = (points: typeof before) => Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y)
      const previousDistance = distance(before)
      if (previousDistance < 1) return
      const old = current.current
      const scale = Math.min(4, Math.max(1, old.scale * distance(after) / previousDistance))
      const rect = frame.current!.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const midpoint = (points: typeof before, axis: 'x' | 'y') => (points[0][axis] + points[1][axis]) / 2
      update({ scale,
        x: midpoint(after, 'x') - centerX - (midpoint(before, 'x') - centerX - old.x) * scale / old.scale,
        y: midpoint(after, 'y') - centerY - (midpoint(before, 'y') - centerY - old.y) * scale / old.scale,
      })
    } else if (before.length === 1) {
      update({ ...current.current, x: current.current.x + after[0].x - before[0].x, y: current.current.y + after[0].y - before[0].y })
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen} onOpenChangeComplete={(isOpen) => {
      if (!isOpen) { update(initialView); pointers.current.clear() }
    }}>
      <Dialog.Trigger className={styles.trigger} aria-label="Enlarge Financial Life Cycle Planning illustration">
        <picture><source type="image/webp" srcSet="/financial-life-cycle-journey.webp" /><img src={source} width={1671} height={941} fetchPriority="high" alt={description} /></picture>
        <span className={styles.expand}><Expand size={19} aria-hidden="true" /></span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup className={styles.popup} initialFocus={close} onKeyDown={(event) => {
          if (event.key === '+' || event.key === '=') { event.preventDefault(); zoom(current.current.scale + 0.5) }
          if (event.key === '-') { event.preventDefault(); zoom(current.current.scale - 0.5) }
          if (event.key === '0') { event.preventDefault(); update(initialView) }
          const shifts: Record<string, [number, number]> = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }
          if (shifts[event.key] && current.current.scale > 1) {
            event.preventDefault()
            const [x, y] = shifts[event.key]
            update({ ...current.current, x: current.current.x + x, y: current.current.y + y })
          }
        }}>
          <Dialog.Title className={styles.srOnly}>Financial Life Cycle Planning</Dialog.Title>
          <Dialog.Description className={styles.srOnly}>Pinch or use the zoom controls to enlarge. Drag or use arrow keys to pan when zoomed. Press Escape to close.</Dialog.Description>
          <Dialog.Close ref={close} className={styles.close} aria-label="Close illustration"><X aria-hidden="true" /></Dialog.Close>
          <div className={styles.stage} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false) }}>
            <div ref={frame} className={styles.frame} onPointerDown={(event) => {
              if (event.pointerType === 'mouse' && event.button !== 0) return
              if (pointers.current.size >= 2) return
              event.currentTarget.setPointerCapture(event.pointerId)
              pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
            }} onPointerMove={move} onPointerUp={(event) => pointers.current.delete(event.pointerId)} onPointerCancel={(event) => pointers.current.delete(event.pointerId)} onLostPointerCapture={(event) => pointers.current.delete(event.pointerId)}>
              <picture style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}>
                <source type="image/webp" srcSet="/financial-life-cycle-journey.webp" />
                <img src={source} width={1671} height={941} alt={description} draggable={false} />
              </picture>
            </div>
          </div>
          <div className={styles.controls} role="group" aria-label="Image zoom controls">
            <button type="button" onClick={() => zoom(view.scale - 0.5)} disabled={view.scale <= 1} aria-label="Zoom out"><Minus size={20} aria-hidden="true" /></button>
            <output aria-label="Zoom level">{Math.round(view.scale * 100)}%</output>
            <button type="button" onClick={() => zoom(view.scale + 0.5)} disabled={view.scale >= 4} aria-label="Zoom in"><Plus size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => update(initialView)} aria-label="Reset zoom to fit image"><RotateCcw size={19} aria-hidden="true" /></button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
