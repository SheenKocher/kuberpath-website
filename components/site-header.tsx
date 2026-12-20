'use client'

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import styles from './site-header.module.css'

type NavigationItem = readonly [string, string]

export function SiteHeader({ logo, navigation }: { logo: ReactNode; navigation: readonly NavigationItem[] }) {
  const header = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDetailsElement>(null)
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const element = header.current
    if (!element) return
    const sections = navigation.flatMap(([, href]) => {
      const section = document.getElementById(href.slice(1))
      return section ? [{ href, section }] : []
    })
    let observer: IntersectionObserver | undefined
    let frame = 0
    // A single reading line chooses the most recently passed section. This
    // avoids competing intersection ratios and retains selection in gaps.
    const updateActive = () => {
      const line = element.offsetHeight + 24
      let next = sections[0]?.href ?? '#home'
      for (const { href, section } of sections) {
        if (section.getBoundingClientRect().top <= line) next = href
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        next = sections.at(-1)?.href ?? next
      }
      setActive(next)
    }
    const observe = () => {
      observer?.disconnect()
      const line = Math.min(element.offsetHeight + 24, window.innerHeight - 2)
      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(updateActive, {
          rootMargin: `-${line}px 0px -${Math.max(0, window.innerHeight - line - 1)}px 0px`, threshold: 0,
        })
        sections.forEach(({ section }) => observer!.observe(section))
      }
      updateActive()
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        setScrolled(previous => window.scrollY > (previous ? 4 : 16))
        // Also reconcile fast jumps, document edges, and restored scroll positions.
        updateActive()
      })
    }
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(observe) : null
    resize?.observe(element)
    observe()
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', observe)
    return () => {
      observer?.disconnect()
      resize?.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', observe)
    }
  }, [navigation])

  function navigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const target = document.getElementById(href.slice(1))
    if (!target) return
    event.preventDefault()
    if (menu.current) menu.current.open = false
    const offset = (header.current?.offsetHeight ?? 94) + 16
    const top = href === '#home' ? 0 : Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset)
    if (window.location.hash !== href) window.history.pushState(null, '', href)
    window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    // Move keyboard context to the destination without interrupting scrolling.
    const originalTabIndex = target.getAttribute('tabindex')
    if (originalTabIndex === null) {
      target.setAttribute('tabindex', '-1')
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
    }
    target.focus({ preventScroll: true })
  }

  const links = navigation.map(([label, href]) => <a key={href} className={styles.link} href={href} aria-current={active === href ? 'location' : undefined} onClick={event => navigate(event, href)}>{label}</a>)

  return <header ref={header} className={`site-header ${styles.header}`} data-scrolled={scrolled} data-expanded-navigation={navigation.length > 7}>
    <div className={`header-inner ${styles.inner}`}>
      {logo}
      <nav className={`desktop-nav ${styles.desktop}`} aria-label="Main navigation">{links}</nav>
      <a className="header-cta" href="#contact" onClick={event => navigate(event, '#contact')}>Connect With Us <ArrowRight size={16} aria-hidden="true" /></a>
      <details ref={menu} className={`mobile-menu ${styles.mobile}`} onKeyDown={event => {
        if (event.key === 'Escape' && menu.current?.open) {
          menu.current.open = false
          menu.current.querySelector('summary')?.focus()
        }
      }}>
        <summary aria-label="Open navigation"><span /><span /><span /></summary>
        <nav aria-label="Mobile navigation">{links}<a href="#contact" onClick={event => navigate(event, '#contact')}>Connect With Us</a></nav>
      </details>
    </div>
  </header>
}
