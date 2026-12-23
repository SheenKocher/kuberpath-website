'use client'

import { useState, type FormEvent } from 'react'

export function ConsultationForm() {
  const [ready, setReady] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = [
      `Full name: ${data.get('name')}`,
      `Phone number: ${data.get('phone')}`,
      `Email address: ${data.get('email')}`,
      '',
      `How can we help?\n${data.get('message')}`,
    ].join('\n')
    const href = `mailto:letstalk@kuberpath.com?subject=${encodeURIComponent('Consultation enquiry')}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setReady(true)
  }

  return (
    <div className="consultation-panel">
      <h3>Request a Consultation</h3>
      <p className="consultation-intro">Share your details below to start a conversation.</p>
      <form onSubmit={handleSubmit}>
        <div className="contact-fields-row">
          <label>Full name<input name="name" autoComplete="name" placeholder="Enter your full name" required maxLength={100} /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+91 98XXXXXXXX" required maxLength={30} /></label>
        </div>
        <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
        <label>How can we help?<textarea name="message" placeholder="Share your investment goals or questions..." required maxLength={3000} rows={4} /></label>
        <div className="consultation-actions"><p aria-live="polite">{ready ? 'Your email app should open with your enquiry ready to send.' : 'This opens your email app with your enquiry ready to send.'}</p><button type="submit" className="button-primary">Connect With Us</button></div>
      </form>
    </div>
  )
}
