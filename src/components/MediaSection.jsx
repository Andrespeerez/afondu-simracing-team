import { useEffect, useRef, useState } from 'react'
import { useContent } from '../context/content-store'
import SectionHeading from './SectionHeading'
import MediaItem from './MediaItem'
import SmartImage from './SmartImage'
import XFeedSection from './XFeedSection'
import LoadingWheel from './LoadingWheel'
import ModalCircuitLines from './ModalCircuitLines'

const TABS = [
  { id: 'galeria', label: 'Galería' },
  { id: 'videos', label: 'Videos' },
  { id: 'noticias', label: 'X / Noticias' },
]

const PAGE_SIZE = 8

// Reparte los vídeos en la cuadrícula del bento (2 columnas en sm, 3 en lg) para que
// todas las filas queden completas. El primero es destacado (2×2) y la última pieza
// se ensancha si hace falta para cerrar la fila.
function videoSpanClass(index, total) {
  if (total === 1) return 'sm:col-span-2 lg:col-span-3'
  if (total === 2) {
    return index === 0 ? 'sm:col-span-2 lg:col-span-2' : 'sm:col-span-2 lg:col-span-1'
  }
  if (index === 0) return 'sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2'
  if (index !== total - 1) return ''
  const classes = []
  if (total % 2 === 0) classes.push('sm:col-span-2')
  if (total % 3 === 1) classes.push('lg:col-span-3')
  else if (total % 3 === 2) classes.push('lg:col-span-2')
  return classes.join(' ')
}

export default function MediaSection() {
  const { mediaItems, tweets, loading } = useContent()
  const [activeTab, setActiveTab] = useState('galeria')
  const [page, setPage] = useState(0)
  const [openId, setOpenId] = useState(null)
  const [dragX, setDragX] = useState(0)
  const [ratios, setRatios] = useState({})
  const [gridWidth, setGridWidth] = useState(() =>
    typeof window !== 'undefined' ? Math.max(320, Math.min(1152, window.innerWidth - 48)) : 1152,
  )
  const gridRef = useRef(null)
  const touchStart = useRef(null)
  const imageWrapRef = useRef(null)
  const pendingDir = useRef(null)

  useEffect(() => {
    const node = gridRef.current
    if (!node) return undefined
    const update = () => {
      const width = Math.round(node.getBoundingClientRect().width)
      if (width > 0) setGridWidth(width)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [activeTab, page, loading.media, loading.noticias])

  const closeOpen = () => setOpenId(null)

  useEffect(() => {
    if (!openId) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenId(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openId])

  const visibleMedia = mediaItems.filter((item) =>
    activeTab === 'videos' ? item.type === 'video' : item.type !== 'video',
  )
  const tabLoading = activeTab === 'noticias' ? loading.noticias : loading.media

  const totalPages = Math.max(1, Math.ceil(visibleMedia.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages - 1)
  const pageItems = visibleMedia.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE)

  const goToPage = (nextPage) => {
    setOpenId(null)
    setPage(nextPage)
  }

  const openMedia = (media) => setOpenId(media.id)

  // Galería justificada: agrupa las piezas en filas usando su proporción real.
  // Cada fila reparte el ancho disponible sin recortar las imágenes.
  const aspectOf = (item) =>
    ratios[item.id] || (item.width && item.height ? item.width / item.height : 1.6)
  const narrow = gridWidth < 768
  const gap = gridWidth >= 1024 ? 24 : 16
  // Alturas objetivo que rotan por fila: unas filas con piezas más grandes y otras con más pequeñas.
  const targetPattern = gridWidth >= 1024 ? [300, 370, 250, 330, 280] : [240, 300, 200, 270, 220]
  const targetFor = (rowIndex) => targetPattern[rowIndex % targetPattern.length]
  const mediaRows = []

  const packRows = (items) => {
    if (narrow) {
      items.forEach((item) => mediaRows.push([{ item, aspect: aspectOf(item) }]))
      return
    }
    let current = []
    let sum = 0
    const flush = (isLast) => {
      if (!current.length) return
      const target = targetFor(mediaRows.length)
      const available = gridWidth - gap * (current.length - 1)
      let height = available / sum
      // La última fila no se estira más de la cuenta si queda corta.
      if (isLast && height > target * 1.35) height = target
      mediaRows.push(current.map((rowItem) => ({ ...rowItem, height: Math.round(height) })))
      current = []
      sum = 0
    }
    items.forEach((item) => {
      const aspect = aspectOf(item)
      current.push({ item, aspect })
      sum += aspect
      const height = (gridWidth - gap * (current.length - 1)) / sum
      if (height <= targetFor(mediaRows.length)) flush(false)
    })
    flush(true)
  }
  packRows(pageItems)

  const openIndex = openId ? visibleMedia.findIndex((item) => item.id === openId) : -1
  const openItem = openIndex >= 0 ? visibleMedia[openIndex] : null

  const goToRelative = (delta) => {
    if (openIndex < 0 || visibleMedia.length < 2) return
    const nextIndex = (openIndex + delta + visibleMedia.length) % visibleMedia.length
    pendingDir.current = delta
    setDragX(0)
    setOpenId(visibleMedia[nextIndex].id)
    const nextPage = Math.floor(nextIndex / PAGE_SIZE)
    if (nextPage !== safePage) setPage(nextPage)
  }

  // Animación de entrada de la nueva imagen al cambiar de foto.
  useEffect(() => {
    const dir = pendingDir.current
    if (!openItem || !dir || !imageWrapRef.current) return
    pendingDir.current = null
    imageWrapRef.current.animate(
      [
        { transform: `translateX(${dir * 70}px)`, opacity: 0.35 },
        { transform: 'translateX(0)', opacity: 1 },
      ],
      { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    )
  }, [openId, openItem])

  useEffect(() => {
    if (!openItem) return undefined
    const onKeyDown = (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      if (visibleMedia.length < 2) return
      const delta = event.key === 'ArrowLeft' ? -1 : 1
      const nextIndex = (openIndex + delta + visibleMedia.length) % visibleMedia.length
      pendingDir.current = delta
      setDragX(0)
      setOpenId(visibleMedia[nextIndex].id)
      const nextPage = Math.floor(nextIndex / PAGE_SIZE)
      if (nextPage !== safePage) setPage(nextPage)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [openItem, openIndex, visibleMedia, safePage])

  return (
    <section id="media" className="py-16 sm:py-24 bg-carbon border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-5 sm:gap-6">
          <SectionHeading title="Media" />

          <div className="flex gap-6 border-b border-white/10 text-xs font-semibold uppercase tracking-[0.15em]">
            {TABS.map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  goToPage(0)
                }}
                className={`pb-3 transition-colors border-b-2 -mb-[1px] ${
                  activeTab === tab.id
                    ? 'border-brand text-white'
                    : 'border-transparent text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {tabLoading ? (
          <LoadingWheel
            className="py-12 min-h-[260px]"
            label={activeTab === 'noticias' ? 'Cargando noticias' : 'Cargando media'}
          />
        ) : activeTab === 'noticias' ? (
          <XFeedSection posts={tweets} />
        ) : visibleMedia.length === 0 ? (
          <p className="font-mono text-xs text-neutral-500 py-12">
            Todavía no hay contenido en esta pestaña.
          </p>
        ) : (
          <>
            <div ref={gridRef}>
              {activeTab === 'videos' ? (
                /* Videos en bento: filas de altura fija y piezas que se ensanchan para llenar todo */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:auto-rows-[240px] gap-5 sm:gap-6">
                  {pageItems.map((item, idx) => (
                    <MediaItem
                      key={item.id}
                      item={item}
                      aspect={aspectOf(item)}
                      spanClass={videoSpanClass(idx, pageItems.length)}
                      onOpenImage={openMedia}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-4 sm:gap-6">
                  {mediaRows.map((row, rowIndex) => (
                    <div
                      key={row.map(({ item }) => item.id).join('-') || rowIndex}
                      className={`flex items-start ${narrow ? 'flex-col' : ''}`}
                      style={{ gap }}
                    >
                      {row.map(({ item, aspect, height }) => (
                        <MediaItem
                          key={item.id}
                          item={item}
                          aspect={aspect}
                          rowHeight={height ?? null}
                          onRatio={(value) =>
                            setRatios((prev) =>
                              Math.abs((prev[item.id] || 0) - value) > 0.01
                                ? { ...prev, [item.id]: value }
                                : prev,
                            )
                          }
                          onOpenImage={openMedia}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-4 sm:gap-5">
                <button
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                  disabled={safePage === 0}
                  className="px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.15em] border border-white/20 text-white hover:border-brand hover:text-brand disabled:opacity-30 disabled:pointer-events-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  ← Anterior
                </button>
                <span className="font-mono text-xs text-neutral-400 tracking-[0.2em]">
                  {String(safePage + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                  disabled={safePage === totalPages - 1}
                  className="px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.15em] border border-white/20 text-white hover:border-brand hover:text-brand disabled:opacity-30 disabled:pointer-events-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  Siguiente →
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal de la galería: pantalla completa, la foto y la historia siempre visibles */}
      {openItem && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={openItem.title}
          onClick={closeOpen}
          onTouchStart={(event) => {
            const touch = event.touches[0]
            touchStart.current = { x: touch.clientX, y: touch.clientY }
          }}
          onTouchMove={(event) => {
            if (!touchStart.current) return
            const touch = event.touches[0]
            const dx = touch.clientX - touchStart.current.x
            const dy = touch.clientY - touchStart.current.y
            if (Math.abs(dx) < Math.abs(dy)) return
            setDragX(Math.max(-140, Math.min(140, dx)))
          }}
          onTouchEnd={(event) => {
            if (!touchStart.current) return
            const touch = event.changedTouches[0]
            const dx = touch.clientX - touchStart.current.x
            const dy = touch.clientY - touchStart.current.y
            touchStart.current = null
            setDragX(0)
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
              goToRelative(dx < 0 ? 1 : -1)
            }
          }}
          onTouchCancel={() => {
            touchStart.current = null
            setDragX(0)
          }}
        >
          <div className="pointer-events-none fixed inset-0" aria-hidden="true">
            <ModalCircuitLines />
          </div>
          <button
            type="button"
            onClick={closeOpen}
            aria-label="Cerrar imagen"
            className="fixed top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/70 border border-white/20 text-neutral-200 hover:text-white hover:border-brand transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <span className="text-lg leading-none" aria-hidden="true">✕</span>
          </button>
          <div className="relative z-10 h-full flex flex-col">
            <div
              className="relative flex-1 min-h-0 flex items-center justify-center px-4 pt-16 pb-3 sm:px-10 sm:pt-16"
              onClick={closeOpen}
            >
              <div
                ref={imageWrapRef}
                className="relative flex items-center justify-center w-full h-full"
                style={{
                  transform: dragX ? `translateX(${dragX * 0.35}px)` : undefined,
                  opacity: dragX ? 0.9 : 1,
                  transition: 'transform 150ms ease-out, opacity 150ms ease-out',
                }}
                onClick={(event) => event.stopPropagation()}
              >
                <SmartImage
                  src={openItem.img}
                  alt={openItem.title}
                  wheelSize={48}
                  loading="eager"
                  className="max-w-full max-h-full w-auto h-auto object-contain cursor-default"
                />
              </div>
              {dragX !== 0 && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-brand/35 via-brand/15 to-transparent"
                    style={{ opacity: dragX > 0 ? Math.min(1, dragX / 90) : 0 }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/3 bg-gradient-to-l from-brand/35 via-brand/15 to-transparent"
                    style={{ opacity: dragX < 0 ? Math.min(1, -dragX / 90) : 0 }}
                  />
                </>
              )}
              {visibleMedia.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      goToRelative(-1)
                    }}
                    aria-label="Imagen anterior"
                    className="group absolute inset-y-0 left-0 z-20 hidden sm:block w-1/4 max-w-[220px] cursor-pointer focus:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-brand/35 via-brand/12 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500 ease-out"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      goToRelative(1)
                    }}
                    aria-label="Imagen siguiente"
                    className="group absolute inset-y-0 right-0 z-20 hidden sm:block w-1/4 max-w-[220px] cursor-pointer focus:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-l from-brand/35 via-brand/12 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500 ease-out"
                    />
                  </button>
                </>
              )}
            </div>
            <div
              className="shrink-0 bg-carbon border-t border-white/15 px-4 sm:px-8 py-4 sm:py-5"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="max-w-4xl mx-auto w-full">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-medium text-white">{openItem.title}</span>
                    <span className="font-mono text-xs text-neutral-400">{openItem.sim}</span>
                  </div>
                  {openItem.urlPost && (
                    <a
                      href={openItem.urlPost}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 bg-brand hover:bg-brand-dark text-white font-mono text-[10px] uppercase tracking-widest transition-colors"
                    >
                      Ver publicación de Instagram ↗
                    </a>
                  )}
                </div>
                {openItem.story && (
                  <p className="mt-2.5 text-sm text-neutral-200 leading-relaxed whitespace-pre-line max-h-[22vh] sm:max-h-28 overflow-y-auto pr-2">
                    {openItem.story}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
