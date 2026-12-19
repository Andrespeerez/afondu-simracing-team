import { useState } from 'react'
import { handleSectionLink } from '../lib/scroll'

const LINKS = [
  ['#equipo', 'Equipo'],
  ['#pilotos', 'Pilotos'],
  ['#palmares', 'Palmarés'],
  ['#media', 'Media'],
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-40 bg-carbon border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <a
          href="#inicio"
          onClick={(event) => handleSectionLink(event, '#inicio')}
          className="flex items-center gap-2.5 shrink-0"
          aria-label="Afondu SimRacing — Inicio"
        >
          <img
            src="/casco_no_fondo_letras.webp"
            alt="Logo de Afondu SimRacing"
            className="h-12 sm:h-14 w-auto"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display italic font-extrabold text-xl sm:text-2xl uppercase tracking-wider text-white">
              Afondu
            </span>
            <span className="font-display italic font-extrabold text-sm sm:text-base uppercase tracking-[0.18em] text-brand">
              SimRacing
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-medium uppercase tracking-[0.15em] text-neutral-300">
          {LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={(event) => handleSectionLink(event, href)}
              className="hover:text-brand transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          onClick={(event) => handleSectionLink(event, '#contacto')}
          className="hidden sm:inline-block text-xs font-semibold uppercase tracking-[0.15em] text-white bg-brand hover:bg-brand-dark px-5 py-2.5 transition-colors"
        >
          Contacto
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="lg:hidden text-white p-2 focus:outline-none"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span
              className={`h-0.5 w-full bg-brand transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}
            ></span>
            <span className={`h-0.5 w-full bg-brand transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
            <span
              className={`h-0.5 w-full bg-brand transition-all ${isOpen ? '-rotate-45 -translate-y-2.25' : ''}`}
            ></span>
          </div>
        </button>
      </div>

      <div
        className={`lg:hidden overflow-hidden bg-carbon border-b border-white/10 transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col px-6 py-4">
          {LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={(event) => {
                handleSectionLink(event, href)
                setIsOpen(false)
              }}
              className="py-3 text-xs font-medium uppercase tracking-[0.2em] text-neutral-300 hover:text-brand transition-colors border-b border-white/5"
            >
              {label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={(event) => {
              handleSectionLink(event, '#contacto')
              setIsOpen(false)
            }}
            className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.15em] text-white bg-brand hover:bg-brand-dark px-4 py-3 transition-colors"
          >
            Contacto
          </a>
        </nav>
      </div>
    </header>
  )
}
