'use client'
import { useRef, useState } from 'react'
import { gtag } from '@/lib/analytics'
import styles from './PhoneLine.module.css'

export const PHONE = '+34 665 95 31 86'

// Teléfono como texto (se puede seleccionar) con botón para copiarlo.
// El único contacto real de la campaña llegó por llamada: que el número se vea.
export default function PhoneLine({ label = '¿Prefieres llamar?', dark = false }: { label?: string; dark?: boolean }) {
  const [copied, setCopied] = useState(false)
  const numRef = useRef<HTMLSpanElement>(null)

  const copy = async () => {
    try { await navigator.clipboard.writeText(PHONE) } catch {
      // Sin permiso de portapapeles: dejamos el número seleccionado para copiarlo a mano
      if (numRef.current) { const r = document.createRange(); r.selectNodeContents(numRef.current); const sel = getSelection(); sel?.removeAllRanges(); sel?.addRange(r) }
    }
    gtag('event', 'phone_copy', { page_path: location.pathname })
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`${styles.line} ${dark ? styles.dark : ''}`}>
      <span className={styles.label}>{label}</span>
      <span ref={numRef} className={styles.number}>{PHONE}</span>
      <button type="button" className={styles.copy} onClick={copy}>{copied ? 'Copiado' : 'Copiar'}</button>
    </div>
  )
}
