import { useEffect, useRef, useState } from 'react'
import { useContent } from '../context/content-store'
import TypewriterText from './TypewriterText'
import LoadingWheel from './LoadingWheel'
import { handleSectionLink } from '../lib/scroll'

let youtubeApiPromise = null

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT)

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        if (previous) previous()
        resolve(window.YT)
      }
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.async = true
      script.onerror = () => reject(new Error('No se pudo cargar la API de YouTube'))
      document.head.appendChild(script)
    })
  }

  return youtubeApiPromise
}

export default function HeroSection() {
  const { general, loading } = useContent()
  const youtubeId = general.hero_youtube_id
  const mediaRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [apiError, setApiError] = useState(false)
  const [showCover, setShowCover] = useState(true)
  const [videoPlaying, setVideoPlaying] = useState(false)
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

  // El reproductor solo se crea cuando el hero está a la vista; fuera de pantalla se destruye.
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

  useEffect(() => {
    const box = mediaRef.current
    if (!box || !youtubeId || !inView) return

    let cancelled = false
    let player = null
    let host = null
    let resizeTimer = null
    let coverTimer = null
    let lastWidth = 0
    let lastHeight = 0

    const showCoverForAWhile = () => {
      clearTimeout(coverTimer)
      setShowCover(true)
      setVideoPlaying(false)
    }

    const hideCoverWhenOverlayEnds = () => {
      clearTimeout(coverTimer)
      coverTimer = setTimeout(() => {
        if (!cancelled) setShowCover(false)
      }, 3500)
    }

    const destroyPlayer = () => {
      try {
        player?.destroy()
      } catch {
        // El reproductor aún no estaba creado.
      }
      player = null
      host?.remove()
      host = null
    }

    const getSize = () => {
      const rect = box.getBoundingClientRect()
      const boxWidth = Math.max(1, Math.round(rect.width))
      const boxHeight = Math.max(1, Math.round(rect.height))
      const isCover = window.matchMedia('(min-width: 1024px) and (orientation: landscape)').matches

      let width = boxWidth
      let height = boxHeight
      if (isCover) {
        const ratio = 16 / 9
        if (boxWidth / boxHeight > ratio) {
          height = Math.round(boxWidth / ratio)
        } else {
          width = Math.round(boxHeight * ratio)
        }
      }

      return { width, height }
    }

    const createPlayer = () => {
      if (cancelled) return
      const YT = window.YT
      if (!YT?.Player) {
        loadYouTubeApi()
          .then(createPlayer)
          .catch(() => {
            if (!cancelled) setApiError(true)
          })
        return
      }
      destroyPlayer()
      showCoverForAWhile()
      const { width, height } = getSize()
      host = document.createElement('div')
      box.appendChild(host)
      player = new YT.Player(host, {
        width,
        height,
        videoId: youtubeId,
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: youtubeId,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return
            const iframe = event.target.getIframe()
            if (iframe) {
              // Alineado abajo: si sobra altura, el recorte cae por arriba y no corta la parte inferior del vídeo.
              Object.assign(iframe.style, {
                position: 'absolute',
                left: '50%',
                bottom: '0',
                transform: 'translateX(-50%)',
                border: '0',
                pointerEvents: 'none',
              })
            }
            event.target.mute()
            event.target.playVideo()
          },
          onStateChange: (event) => {
            if (!cancelled) setVideoPlaying(event.data === YT.PlayerState.PLAYING)
            if (event.data === YT.PlayerState.PLAYING) {
              // YouTube tarda unos segundos en ocultar su capa de título y controles.
              hideCoverWhenOverlayEnds()
            } else if (event.data === YT.PlayerState.ENDED) {
              showCoverForAWhile()
              event.target.seekTo(0)
              event.target.playVideo()
            } else if (event.data === YT.PlayerState.PAUSED) {
              showCoverForAWhile()
              event.target.playVideo()
            } else if (
              event.data === YT.PlayerState.UNSTARTED ||
              event.data === YT.PlayerState.CUED
            ) {
              showCoverForAWhile()
            }
          },
        },
      })
    }

    // YouTube no reescala bien el vídeo interno al cambiar el tamaño del iframe.
    // Recreamos el reproductor cuando el tamaño se estabiliza.
    const onResize = () => {
      const rect = box.getBoundingClientRect()
      const width = Math.round(rect.width)
      const height = Math.round(rect.height)
      if (width === lastWidth && height === lastHeight) return
      lastWidth = width
      lastHeight = height
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(createPlayer, 250)
    }

    const initialRect = box.getBoundingClientRect()
    lastWidth = Math.round(initialRect.width)
    lastHeight = Math.round(initialRect.height)

    const observer = new ResizeObserver(onResize)
    observer.observe(box)

    loadYouTubeApi()
      .then(() => {
        if (!cancelled) createPlayer()
      })
      .catch(() => {
        if (!cancelled) setApiError(true)
      })

    return () => {
      cancelled = true
      clearTimeout(resizeTimer)
      clearTimeout(coverTimer)
      observer.disconnect()
      destroyPlayer()
      setVideoPlaying(false)
      setShowCover(true)
    }
  }, [youtubeId, inView])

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
        {apiError && youtubeId && (
          <iframe
            className="absolute inset-0 w-full h-full border-0 pointer-events-none"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3`}
            title="Vídeo de presentación de Afondu SimRacing"
            allow="autoplay; encrypted-media"
            frameBorder="0"
          />
        )}
        {/* Degradados por encima del vídeo y la portada (z-25) para fundir el borde inferior con el fondo */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 z-[25] bg-gradient-to-t from-carbon to-transparent lg:landscape:inset-0 lg:landscape:h-auto lg:landscape:bg-gradient-to-t lg:landscape:from-carbon lg:landscape:via-carbon/60 lg:landscape:to-carbon/10" />
        <div className="pointer-events-none absolute inset-0 z-[25] hidden lg:landscape:block bg-gradient-to-r from-carbon/80 via-transparent to-transparent" />
        {/* Oculta los controles que YouTube muestra al pausar o al terminar el vídeo */}
        {!apiError && youtubeId && (
          <div
            className={`pointer-events-none absolute inset-0 z-20 bg-black bg-cover bg-center transition-opacity duration-500 ${
              showCover ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg), url(https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg)`,
            }}
            aria-hidden="true"
          />
        )}
        {/* Rueda de carga sobre la portada mientras el vídeo arranca */}
        {!apiError && youtubeId && inView && showCover && !videoPlaying && (
          <LoadingWheel size={56} className="absolute inset-0 z-30" />
        )}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-8 lg:landscape:pt-0">
        <div className="max-w-3xl">
          <p className="font-mono text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.2em] text-brand mb-3 sm:mb-4 min-h-[1.5em] flex items-center">
            {loading.general ? (
              <LoadingWheel size={18} label="Cargando" />
            ) : (
              <TypewriterText key={general.hero_subtitulo} text={general.hero_subtitulo} />
            )}
          </p>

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
