'use client'

import { useId, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import styles from './connect-card.module.css'

export function CopyContactDetail({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const [manual, setManual] = useState(false)
  const fieldId = useId()

  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setManual(false)
    } catch {
      setCopied(false)
      setManual(true)
    }
  }

  return <div className={styles.detailCopy}>
    <button type="button" onClick={copy} aria-label={`Copy ${label}`} title={`Copy ${label}`}>
      {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
    </button>
    <span className="sr-only" role="status">{copied ? `${label} copied.` : manual ? `Select the ${label} below to copy it.` : ''}</span>
    {manual && <div className={styles.manualDetail}><label htmlFor={fieldId}>Copy {label}</label><input id={fieldId} readOnly value={value} onFocus={event => event.currentTarget.select()} /></div>}
  </div>
}
