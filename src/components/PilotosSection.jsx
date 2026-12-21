import { createElement, useEffect, useRef, useState } from 'react'
import DOMPurify from 'dompurify'
import { Calendar, Flag, MapPin, Trophy } from 'lucide-react'
import { communityFlagUrl } from '../lib/communities'
import { useContent } from '../context/content-store'
import SectionHeading from './SectionHeading'
import LoadingWheel from './LoadingWheel'
import SmartImage from './SmartImage'
import CircuitLines from './CircuitLines'
import ModalCircuitLines from './ModalCircuitLines'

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

function YouTubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  )
}

function TikTokIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 5.82A4.28 4.28 0 0115.54 3h-3.09v12.4a2.59 2.59 0 01-2.59 2.5 2.6 2.6 0 01-2.6-2.6c0-1.42 1.37-2.5 2.77-2.5.28 0 .55.03.81.1V9.5a5.8 5.8 0 00-.81-.06A5.69 5.69 0 004.6 15.3 5.69 5.69 0 0010.29 21a5.69 5.69 0 005.68-5.7V8.9a7.35 7.35 0 004.28 1.37V7.17a4.28 4.28 0 01-3.65-1.35z" />
    </svg>
  )
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function TwitchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
    </svg>
  )
}

const PILOT_FIELDS = [
  { key: 'birthDate', Icon: Calendar, label: 'Fecha nacimiento' },
  { key: 'community', Icon: MapPin, label: 'Comunidad autónoma' },
  { key: 'startYear', Icon: Trophy, label: 'Año inicio competición' },
  { key: 'modality', Icon: Flag, label: 'Modalidad preferida' },
]

// Marco de foto y paneles con esquinas recortadas, como en la ficha impresa.
const FRAME_CLIP = 'polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px)'
const PANEL_CLIP = 'polygon(0 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%)'

function FichaHeading({ children }) {
  return (
    <div className="flex items-stretch">
      <span className="mr-2 flex items-center gap-[3px]" aria-hidden="true">
        <span className="block h-7 w-2 -skew-x-[22deg] bg-brand sm:h-8" />
        <span className="block h-7 w-2 -skew-x-[22deg] bg-brand sm:h-8" />
      </span>
      <span
        className="flex flex-1 items-center border-b-2 border-brand bg-neutral-900/95 py-1 pl-3 pr-8 sm:pr-12"
        style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 18px) 100%, 0 100%)' }}
      >
        <span className="font-display italic font-bold uppercase tracking-wide text-white text-2xl sm:text-3xl leading-none">
          {children}
        </span>
      </span>
    </div>
  )
}

function FichaPanel({ children }) {
  return (
    <div className="mt-3 bg-white/45 p-px" style={{ clipPath: PANEL_CLIP }}>
      <div className="bg-[#1a1a1a] p-4 sm:p-6" style={{ clipPath: PANEL_CLIP }}>
        {children}
      </div>
    </div>
  )
}

const PLATFORMS = [
  ['instagram', 'Instagram', InstagramIcon],
  ['x', 'X', XIcon],
  ['youtube', 'YouTube', YouTubeIcon],
  ['tiktok', 'TikTok', TikTokIcon],
  ['facebook', 'Facebook', FacebookIcon],
  ['twitch', 'Twitch', TwitchIcon],
]

function PilotSocialLinks({ pilot }) {
  const links = PLATFORMS.map(([key, label, Icon]) => {
    const social = pilot.socials?.find((item) => item.key === key)
    return { key, label, Icon, url: social?.url || '' }
  }).filter((item) => item.url)

  if (!links.length) return null

  return (
    <div className="flex flex-wrap items-center gap-4">
      {links.map(({ key, label, url, Icon }) => (
        <a
          key={key}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          title={label}
          aria-label={label}
          className="text-neutral-200 hover:text-brand transition-colors focus:outline-none focus-visible:text-brand"
        >
          {createElement(Icon, { className: 'w-5 h-5' })}
        </a>
      ))}
    </div>
  )
}

export default function PilotosSection() {
  const { pilots, pilotsLoading: loading, pilotsError: error } = useContent()
  const [selectedPilot, setSelectedPilot] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [hoveredCard, setHoveredCard] = useState(null)
  const [direction, setDirection] = useState(1)
  const dragRef = useRef({ startX: 0, dragging: false, moved: false })

  const total = pilots.length
  const currentIndex = total ? ((activeIndex % total) + total) % total : 0
  const activePilot = total ? pilots[currentIndex] : null

  const goTo = (index) => {
    if (!total) return
    setDirection(index >= currentIndex ? 1 : -1)
    setActiveIndex(((index % total) + total) % total)
  }

  const go = (step) => {
    if (!total) return
    setDirection(step)
    setActiveIndex((prev) => (((prev + step) % total) + total) % total)
  }

  useEffect(() => {
    if (!selectedPilot) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedPilot(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedPilot])

  // Avance automático cada 5 s; se pausa al pasar el ratón, arrastrar, abrir la ficha o con movimiento reducido.
  useEffect(() => {
    if (!total || selectedPilot || hovered) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => {
      if (document.hidden) return
      setDirection(1)
      setActiveIndex((prev) => (((prev + 1) % total) + total) % total)
    }, 5000)
    return () => clearInterval(timer)
  }, [total, selectedPilot, hovered, activeIndex])

  const handleStageKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    }
  }

  const handlePointerDown = (event) => {
    dragRef.current = { startX: event.clientX, dragging: true, moved: false }
    setHoveredCard(null)
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current.dragging) return
    if (Math.abs(event.clientX - dragRef.current.startX) > 12) {
      dragRef.current.moved = true
    }
  }

  const handlePointerUp = (event) => {
    if (!dragRef.current.dragging) return
    const delta = event.clientX - dragRef.current.startX
    dragRef.current.dragging = false
    if (dragRef.current.moved && Math.abs(delta) > 40) {
      go(delta < 0 ? 1 : -1)
    }
  }

  const handlePointerCancel = () => {
    dragRef.current.dragging = false
    setHoveredCard(null)
  }

  const safeCareer = selectedPilot?.career ? DOMPurify.sanitize(selectedPilot.career) : ''

  const handleCardClick = (index) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false
      return
    }
    if (index === currentIndex) {
      setSelectedPilot(pilots[index])
    } else {
      goTo(index)
    }
  }

  return (
    <section id="pilotos" className="relative py-16 sm:py-24 bg-carbon border-b border-white/10 overflow-hidden">
      <CircuitLines />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10">
          <SectionHeading eyebrow="Los protagonistas" title="Pilotos" />

          {!loading && total > 0 && (
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-neutral-500">
                {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Piloto anterior"
                className="w-10 h-10 border border-white/20 hover:border-brand hover:bg-brand transition-colors"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Piloto siguiente"
                className="w-10 h-10 border border-white/20 hover:border-brand hover:bg-brand transition-colors"
              >
                →
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <LoadingWheel className="py-12 min-h-[280px]" label="Cargando pilotos" />
        ) : error ? (
          <div className="border border-red-500/30 bg-red-500/5 p-6 text-sm text-neutral-300">
            <p className="font-mono text-xs text-brand uppercase mb-2">
              No se han podido cargar los pilotos
            </p>
            {error}
          </div>
        ) : total === 0 ? (
          <p className="font-mono text-xs text-neutral-500 py-12">
            No hay pilotos configurados en la hoja.
          </p>
        ) : (
          <>
            <div
              role="group"
              aria-roledescription="carrusel"
              aria-label="Pilotos de Afondu SimRacing"
              tabIndex={0}
              onKeyDown={handleStageKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              onPointerLeave={handlePointerCancel}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => {
                setHovered(false)
                setHoveredCard(null)
              }}
              className="relative h-[370px] sm:h-[380px] md:h-[450px] overflow-hidden select-none cursor-grab active:cursor-grabbing outline-none focus-visible:ring-1 focus-visible:ring-brand/60"
              style={{ touchAction: 'pan-y' }}
            >
              {pilots.map((pilot, index) => {
                let offset = index - currentIndex
                if (offset > total / 2) offset -= total
                if (offset < -total / 2) offset += total

                const abs = Math.abs(offset)
                const isActive = offset === 0
                const visible = abs <= 3
                const isHovered = hoveredCard === index && !isActive && visible
                const scale = Math.max(0.68, 1 - abs * 0.12) * (isHovered ? 1.06 : 1)
                const lift = isHovered ? -8 : 0

                return (
                  <button
                    type="button"
                    key={pilot.slug}
                    onClick={() => handleCardClick(index)}
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse') setHoveredCard(index)
                    }}
                    onPointerLeave={() =>
                      setHoveredCard((prev) => (prev === index ? null : prev))
                    }
                    aria-label={isActive ? `Ver perfil de ${pilot.name}` : `Ver a ${pilot.name}`}
                    aria-current={isActive ? 'true' : undefined}
                    tabIndex={visible ? 0 : -1}
                    style={{
                      zIndex: isHovered ? 25 : 20 - abs,
                      opacity: visible ? (abs === 3 ? 0.35 : 1) : 0,
                      pointerEvents: visible ? 'auto' : 'none',
                      transform: `translateX(calc(-50% + ${offset * 106}%)) translateY(${abs * 16 + lift}px) rotate(${offset * 3.5}deg) scale(${scale})`,
                      transition:
                        'transform 550ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease',
                    }}
                    className="absolute left-1/2 top-6 sm:top-8 w-[60vw] max-w-[250px] sm:w-[220px] sm:max-w-none md:w-[290px] text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <div
                      className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900 border transition-[border-color,box-shadow] duration-300 ${
                        isActive || isHovered
                          ? 'border-brand shadow-[0_25px_70px_-25px_rgba(220,38,38,0.65)]'
                          : 'border-white/10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]'
                      }`}
                    >
                      {pilot.photo ? (
                        <SmartImage
                          src={pilot.photo}
                          alt={pilot.name}
                          wheelSize={44}
                          draggable="false"
                          className={`w-full h-full object-cover transition-[filter] duration-300 ${
                            isActive || isHovered ? '' : 'grayscale-[35%]'
                          }`}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-display text-5xl text-neutral-700">
                          {pilot.name.slice(0, 1)}
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    </div>
                  </button>
                )
              })}

              <div className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-20 bg-gradient-to-r from-carbon to-transparent z-30" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-20 bg-gradient-to-l from-carbon to-transparent z-30" />
            </div>

            {activePilot && (
              <div
                key={`${currentIndex}-${direction}`}
                className={`mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center sm:text-left ${
                  direction >= 0 ? 'pilot-name-in' : 'pilot-name-in-rev'
                }`}
                aria-live="polite"
              >
                <div>
                  <h3 className="font-display italic font-bold text-3xl sm:text-4xl uppercase text-white leading-none">
                    {activePilot.name}
                  </h3>
                  {activePilot.age && (
                    <p className="text-xs text-neutral-500 mt-2 font-mono uppercase tracking-wider">
                      {activePilot.age} años
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPilot(activePilot)}
                  className="bg-brand hover:bg-brand-dark text-white font-semibold text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-colors"
                >
                  Ver perfil ↗
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {selectedPilot && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 overflow-y-auto p-4 sm:p-8"
          onClick={() => setSelectedPilot(null)}
        >
          {/* Patrón propio de curvas rojas alrededor del modal */}
          <div className="pointer-events-none fixed inset-0" aria-hidden="true">
            <ModalCircuitLines />
          </div>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Ficha de ${selectedPilot.name}`}
            className="relative z-10 max-w-4xl mx-auto my-6 sm:my-10 bg-carbon border-2 border-white/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)] overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Adornos rojos diagonales en las esquinas */}
            <div
              className="pointer-events-none absolute -top-20 -left-20 h-44 w-44 rotate-45 bg-brand/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-52 w-52 rotate-45 bg-brand/10"
              aria-hidden="true"
            />

            {/* Cerrar flotando en la esquina superior derecha */}
            <button
              type="button"
              onClick={() => setSelectedPilot(null)}
              aria-label="Cerrar ficha de piloto"
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/70 border border-white/20 text-neutral-200 hover:text-white hover:border-brand transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <span className="text-lg leading-none" aria-hidden="true">✕</span>
            </button>

            <div className="relative px-5 sm:px-8 lg:px-10 pt-8 pb-6 sm:pt-10 sm:pb-8">
              <div className="grid gap-6 sm:gap-8 md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)] items-start">
                {/* Foto con marco rojo y esquinas recortadas; redes debajo */}
                <div className="mx-auto w-full max-w-[220px] sm:max-w-[240px] md:max-w-none">
                  <div className="bg-brand p-[3px]" style={{ clipPath: FRAME_CLIP }}>
                    <div
                      className="aspect-[4/5] overflow-hidden bg-neutral-900"
                      style={{ clipPath: FRAME_CLIP }}
                    >
                      {selectedPilot.photo ? (
                        <SmartImage
                          src={selectedPilot.photo}
                          alt={selectedPilot.name}
                          wheelSize={64}
                          loading="eager"
                          className="w-full h-full object-cover grayscale-[20%]"
                        />
                      ) : (
                        <div className="w-full h-full min-h-[220px] flex items-center justify-center font-display text-6xl text-neutral-700">
                          {selectedPilot.name.slice(0, 1)}
                        </div>
                      )}
                    </div>
                  </div>
                  {selectedPilot.socials?.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                      <PilotSocialLinks pilot={selectedPilot} />
                    </div>
                  )}
                </div>

                {/* Datos del piloto */}
                <div className="min-w-0">
                  <div className="mb-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand mb-1">
                      Piloto Afondu
                    </p>
                    <h3 className="font-display italic font-extrabold uppercase text-4xl sm:text-5xl leading-[0.9]">
                      {selectedPilot.name}
                    </h3>
                    {selectedPilot.age && (
                      <p className="mt-2 font-mono text-xs uppercase tracking-wider text-neutral-300">
                        {selectedPilot.age} años
                      </p>
                    )}
                  </div>

                  <FichaHeading>Información piloto</FichaHeading>

                  <div className="mt-4 space-y-3 sm:space-y-4">
                    {PILOT_FIELDS.map(({ key, Icon, label }) => {
                      const value = selectedPilot[key]
                      const flag = key === 'community' ? communityFlagUrl(value) : ''
                      return (
                        <div
                          key={key}
                          className="grid grid-cols-[26px_minmax(0,1fr)] sm:grid-cols-[30px_minmax(0,1fr)] gap-3 items-start"
                        >
                          {createElement(Icon, {
                            className: 'mt-0.5 w-6 h-6 sm:w-7 sm:h-7 text-brand',
                            strokeWidth: 2.2,
                            'aria-hidden': 'true',
                          })}
                          <div className="min-w-0">
                            <p className="font-display italic font-bold uppercase tracking-wide text-xs sm:text-sm text-white leading-none mb-1.5">
                              {label}
                            </p>
                            <p className="min-h-[36px] flex items-center gap-2.5 rounded-md border border-white/45 bg-white/[0.04] px-3 py-1.5 text-sm text-neutral-100">
                              {flag && (
                                <img
                                  src={flag}
                                  alt=""
                                  className="h-4 w-6 shrink-0 rounded-[2px] object-cover ring-1 ring-white/25"
                                />
                              )}
                              <span className="min-w-0">{value || '—'}</span>
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Trayectoria: un solo bloque */}
              <div className="mt-8 sm:mt-10">
                <FichaPanel>
                  <FichaHeading>Trayectoria</FichaHeading>
                  {selectedPilot.career ? (
                    <div
                      className="pilot-bio mt-4 max-w-none"
                      dangerouslySetInnerHTML={{ __html: safeCareer }}
                    />
                  ) : (
                    <p className="mt-4 text-sm italic text-neutral-500">
                      Cuéntanos tu trayectoria en el simracing, tus inicios, logros y objetivos…
                    </p>
                  )}
                </FichaPanel>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
