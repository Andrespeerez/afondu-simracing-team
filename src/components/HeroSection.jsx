import { useEffect, useRef, useState } from 'react'
import { useContent } from '../context/content-store'
import TypewriterText from './TypewriterText'
import LoadingWheel from './LoadingWheel'
import { handleSectionLink } from '../lib/scroll'

// Vídeo de fondo (MP4 directo, por ejemplo una release de GitHub): arranca silenciado,
// en bucle y sin controles. Solo muestra controles si el navegador bloquea el autoplay.
function HeroVideo({ src }) {
  const videoRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [needsControls, setNeedsControls] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.play().catch(() => setNeedsControls(true))
  }, [])

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        controls={needsControls}
        onCanPlay={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
      {!loaded && <LoadingWheel size={56} className="absolute inset-0 z-30" />}
    </>
  )
}

export default function HeroSection() {
  const { general, loading } = useContent()
  const videoSrc = String(general.hero_video || '').trim()
  const mediaRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [racePlayed, setRacePlayed] = useState(false)

  // La entrada del titular solo arranca cuando la página ya está cargada y las fuentes listas.
  useEffect(() => {
    let cancelled = false
    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', resolve, { once: true })
    })
    const timeout = new Promise((resolve) => setTimeout(resolve, 1200))
    const fontsReady = document.fonts?.ready ?? Promise.resolve()
    Promise.race([Promise.all([pageLoaded, fontsReady]), timeout]).then(() => {
      if (cancelled) return
      requestAnimationFrame(() => {
        if (!cancelled) setRacePlayed(true)
      })
    })
    return () => {
      cancelled = true
    }
  }, [])

  // El reproductor solo se monta cuando el hero está a la vista; fuera de pantalla se desmonta.
  useEffect(() => {
    const box = mediaRef.current
    if (!box) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="inicio"
      className="relative flex flex-col justify-end bg-carbon pb-10 pt-20 border-b border-white/10 overflow-hidden lg:landscape:min-h-[92vh] lg:landscape:pb-20 lg:landscape:pt-36"
    >
      {/* Vídeo: 16:9 completo en pantallas estrechas o verticales; fondo a pantalla completa en escritorio apaisado */}
      <div
        ref={mediaRef}
        className="relative z-0 w-full aspect-video overflow-hidden bg-black lg:landscape:absolute lg:landscape:inset-0 lg:landscape:aspect-auto"
      >
        {videoSrc && inView && <HeroVideo key={videoSrc} src={videoSrc} />}
        {/* Degradados por encima del vídeo (z-25) para fundir el borde inferior con el fondo */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 z-[25] bg-gradient-to-t from-carbon to-transparent lg:landscape:inset-0 lg:landscape:h-auto lg:landscape:bg-gradient-to-t lg:landscape:from-carbon lg:landscape:via-carbon/60 lg:landscape:to-carbon/10" />
        <div className="pointer-events-none absolute inset-0 z-[25] hidden lg:landscape:block bg-gradient-to-r from-carbon/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-8 lg:landscape:pt-0">
        <div className="max-w-3xl">
          <div className="font-mono text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.2em] text-brand mb-3 sm:mb-4 min-h-[1.5em] flex items-center">
            {loading.general ? (
              <LoadingWheel size={18} label="Cargando" />
            ) : (
              <TypewriterText key={general.hero_subtitulo} text={general.hero_subtitulo} />
            )}
          </div>

          <h1 className="font-display italic font-extrabold text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tight leading-[0.9] mb-5 sm:mb-6">
            <span className={`${racePlayed ? 'race-in' : 'race-hold'} block text-brand`}>
              Afondu
            </span>
            <span className={`${racePlayed ? 'race-in race-in-delay' : 'race-hold'} block`}>
              <span className="inline-block -skew-x-12 bg-brand px-3 sm:px-4 pb-1">
                <span className="inline-block skew-x-12 text-white">SimRacing</span>
              </span>
            </span>
          </h1>

          <div className="skid-line w-24 h-1.5 bg-brand mb-5 sm:mb-6" aria-hidden="true"></div>

          <p className="text-neutral-200 text-sm sm:text-lg max-w-xl leading-relaxed mb-7 sm:mb-10 font-normal">
            {general.hero_descripcion}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#contacto"
              onClick={(event) => handleSectionLink(event, '#contacto')}
              className="bg-brand hover:bg-brand-dark text-white font-semibold text-xs uppercase tracking-[0.18em] px-6 sm:px-7 py-3.5 sm:py-4 transition-colors"
            >
              Contacto
            </a>
            <a
              href="#media"
              onClick={(event) => handleSectionLink(event, '#media')}
              className="bg-transparent hover:bg-white/5 text-white border border-white/25 hover:border-brand font-semibold text-xs uppercase tracking-[0.18em] px-6 sm:px-7 py-3.5 sm:py-4 transition-colors"
            >
              Galería y Onboards
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
