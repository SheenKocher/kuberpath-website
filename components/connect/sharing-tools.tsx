'use client'

import { useState } from 'react'
import { Copy, Download, QrCode, Share2, X } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { businessContact as contact } from '@/lib/data/business-contact'
import styles from './connect-card.module.css'

export function SharingTools() {
  const [status, setStatus] = useState('')
  const [manualCopy, setManualCopy] = useState(false)
  const [sharing, setSharing] = useState(false)

  async function copyLink() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(contact.canonicalUrl)
      setManualCopy(false)
      setStatus('Card link copied.')
    } catch {
      setManualCopy(true)
      setStatus('Select and copy the card link below.')
    }
  }

  async function share() {
    if (!navigator.share) { await copyLink(); return }
    setSharing(true)
    try {
      await navigator.share({ title: `${contact.name} | ${contact.brand}`, text: contact.shareMessage, url: contact.canonicalUrl })
      setStatus('Card shared.')
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) await copyLink()
    } finally { setSharing(false) }
  }

  const feedback = <div className={styles.feedback}>
    <p role="status" aria-live="polite">{status}</p>
    {manualCopy && <label className={styles.copyField}>Card link<input readOnly value={contact.canonicalUrl} onFocus={event => event.currentTarget.select()} /></label>}
  </div>

  return <div className={styles.sharing}>
    <div className={styles.sharingButtons}>
      <button type="button" className={styles.secondaryButton} onClick={share} disabled={sharing}><Share2 size={18} aria-hidden="true" />Share Card</button>
      <Dialog>
        <DialogTrigger className={styles.secondaryButton}><QrCode size={18} aria-hidden="true" />Show QR Code</DialogTrigger>
        <DialogPortal>
          <DialogOverlay className={styles.overlay} />
          <DialogContent className={styles.dialog}>
            <DialogClose className={styles.close} aria-label="Close QR code"><X size={21} aria-hidden="true" /></DialogClose>
            <DialogTitle className={styles.dialogTitle}>{contact.brand}</DialogTitle>
            <DialogDescription className={styles.dialogDescription}>Scan to connect with us.</DialogDescription>
            <img className={styles.qrImage} src="/connect/qr" width={768} height={768} alt={`QR code linking to ${contact.canonicalUrl}`} />
            <a className={styles.primaryButton} href="/connect/qr" download="KuberPath-Connect-QR.png"><Download size={18} aria-hidden="true" />Download QR Code</a>
            <button type="button" className={styles.secondaryButton} onClick={copyLink}><Copy size={18} aria-hidden="true" />Copy Link</button>
            {feedback}
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </div>
    <button type="button" className={styles.copyButton} onClick={copyLink}><Copy size={15} aria-hidden="true" />Copy Link</button>
    {feedback}
  </div>
}
