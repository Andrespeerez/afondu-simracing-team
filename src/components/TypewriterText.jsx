import { useEffect, useMemo, useState } from 'react'

const TYPE_MS = 70
const DELETE_MS = 35
const HOLD_MS = 1800
const GAP_MS = 420

/**
 * Efecto de máquina de escribir que rota entre las palabras separadas por "·".
 * Ej.: "Subidas de Montaña · Rally · Circuitos".
 */
export default function TypewriterText({ text, className = '' }) {
  const words = useMemo(
    () =>
      String(text ?? '')
        .split('·')
        .map((part) => part.trim())
        .filter(Boolean),
    [text],
  )

  const [wordIndex, setWordIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reducedMotion || words.length === 0) return undefined

    const current = words[wordIndex % words.length]
    let timer

    if (!deleting) {
      if (charCount < current.length) {
        timer = setTimeout(() => setCharCount(charCount + 1), TYPE_MS)
      } else if (words.length > 1) {
        timer = setTimeout(() => setDeleting(true), HOLD_MS)
      }
    } else if (charCount > 0) {
      timer = setTimeout(() => setCharCount(charCount - 1), DELETE_MS)
    } else {
      timer = setTimeout(() => {
        setDeleting(false)
        setWordIndex((index) => (index + 1) % words.length)
      }, GAP_MS)
    }

    return () => clearTimeout(timer)
  }, [charCount, deleting, reducedMotion, wordIndex, words])

  if (reducedMotion || words.length === 0) {
    return <span className={className}>{text}</span>
  }

  const current = words[wordIndex % words.length]
  const visible = current.slice(0, charCount)

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="sr-only">{words.join(' · ')}</span>
      <span aria-hidden="true">{visible}</span>
      <span
        aria-hidden="true"
        className="caret-blink inline-block w-[0.55ch] h-[0.95em] ml-[0.15em] translate-y-[0.12em] bg-brand"
      />
    </span>
  )
}
