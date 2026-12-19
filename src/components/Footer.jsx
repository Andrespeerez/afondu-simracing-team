import { createElement, useEffect, useRef, useState } from 'react'
import { useContent } from '../context/content-store'

function DiscordIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.317 4.37a19.79 19.79 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 00.031.056 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 01.078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.009c.12.099.246.198.373.292a.077.077 0 01-.006.128 12.3 12.3 0 01-1.873.891.077.077 0 00-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 00.084.029 19.84 19.84 0 006.002-3.03.077.077 0 00.032-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.029zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

function XIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z" />
    </svg>
  )
}

const SOCIALS = [
  { key: 'discord', label: 'Discord', urlKey: 'url_discord', Icon: DiscordIcon },
  { key: 'instagram', label: 'Instagram', urlKey: 'url_instagram', Icon: InstagramIcon },
  { key: 'x', label: 'X', urlKey: 'url_x', Icon: XIcon },
]

export default function Footer() {
  const { general } = useContent()
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const copyEmail = async () => {
    const email = String(general.email_contacto || '').trim()
    if (!email) return
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        const input = document.createElement('textarea')
        input.value = email
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      setCopied(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer id="contacto" className="bg-[#c81e1e] text-white">
      <div className="max-w-6xl mx-auto px-6 py-14 sm:py-24">
        <div className="grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-white mb-4">
              ¿Hablamos?
            </p>
            <h2 className="font-display italic font-extrabold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight leading-[0.95] mb-4 sm:mb-5">
              Contacto
            </h2>
            <p className="text-white text-sm sm:text-lg max-w-xl leading-relaxed">
              Para consultas de patrocinio, prensa o información del equipo, escríbenos.
            </p>
          </div>

          <div className="md:col-span-5 md:text-right">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white mb-2">
              Escríbenos
            </p>
            <button
              type="button"
              onClick={copyEmail}
              title="Copiar correo al portapapeles"
              style={{ fontSize: 'clamp(1.125rem, 1.75vw, 1.75rem)' }}
              className="inline-block font-display font-bold leading-tight text-black hover:text-white transition-colors underline underline-offset-[10px] decoration-2 decoration-black/40 hover:decoration-white/60 whitespace-nowrap md:text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {general.email_contacto}
            </button>
            <p
              role="status"
              aria-live="polite"
              className={`mt-3 font-mono text-xs font-semibold md:text-right transition-opacity duration-200 ${
                copied ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {copied ? 'Copiado al portapapeles' : '\u00a0'}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-brand-dark">
        <div className="max-w-6xl mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white">
          <div className="flex items-center gap-3">
            <img
              src="/casco_no_fondo_letras.webp"
              alt="Logo de Afondu SimRacing"
              className="h-11 w-auto"
            />
            <span>© {new Date().getFullYear()} Afondu SimRacing.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 sm:gap-6 uppercase tracking-widest">
            {SOCIALS.map(({ key, label, urlKey, Icon }) => {
              const url = String(general[urlKey] || '').trim()
              if (!url) return null
              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {createElement(Icon, { className: 'w-4 h-4 shrink-0', 'aria-hidden': 'true' })}
                  <span>{label}</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
