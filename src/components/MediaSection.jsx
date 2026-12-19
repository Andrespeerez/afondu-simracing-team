import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useContent } from '../context/content-store'
import SectionHeading from './SectionHeading'
import MediaItem from './MediaItem'
import XFeedSection from './XFeedSection'
import LoadingWheel from './LoadingWheel'

const TABS = [
  { id: 'galeria', label: 'Galería' },
  { id: 'videos', label: 'Videos' },
  { id: 'noticias', label: 'X / Noticias' },
]

const PAGE_SIZE = 8

export default function MediaSection() {
  const { mediaItems, tweets, tweetsLive, loading } = useContent()
  const [activeTab, setActiveTab] = useState('galeria')
  const [page, setPage] = useState(0)
  const [expandedId, setExpandedId] = useState(null)
  const [ratios, setRatios] = useState({})
  const [gridWidth, setGridWidth] = useState(() =>
    typeof window !== 'undefined' ? Math.max(320, Math.min(1152, window.innerWidth - 48)) : 1152,
  )
  const gridRef = useRef(null)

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
  }, [activeTab, page, expandedId, loading.media, loading.noticias])

  useEffect(() => {
    if (!expandedId) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setExpandedId(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expandedId])

  const visibleMedia = mediaItems.filter((item) =>
    activeTab === 'videos' ? item.type === 'video' : item.type !== 'video',
  )
  const tabLoading = activeTab === 'noticias' ? loading.noticias : loading.media

  const totalPages = Math.max(1, Math.ceil(visibleMedia.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages - 1)
  const pageItems = visibleMedia.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE)

  // Ejecuta un cambio de estado con transición animada entre el bento anterior y el nuevo.
  const withViewTransition = (update) => {
    const run = () => flushSync(update)
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (typeof document !== 'undefined' && document.startViewTransition && !reduceMotion) {
      document.startViewTransition(run)
    } else {
      run()
    }
  }

  const goToPage = (nextPage) => {
    withViewTransition(() => {
      setPage(nextPage)
      setExpandedId(null)
    })
  }

  // Galería justificada: agrupa las piezas en filas usando su proporción real.
  // Cada fila reparte el ancho disponible sin recortar las imágenes.
  const aspectOf = (item) => ratios[item.id] || 1.6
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

  const expandedIndex = pageItems.findIndex((item) => item.id === expandedId)
  if (expandedIndex >= 0) {
    const expandedItem = pageItems[expandedIndex]
    const aspect = aspectOf(expandedItem)
    const before = pageItems.slice(0, expandedIndex)
    const after = pageItems.slice(expandedIndex + 1)
    packRows(before)
    if (narrow) {
      mediaRows.push([{ item: expandedItem, aspect, featured: true }])
    } else {
      const maxHeight = gridWidth >= 1024 ? 500 : 380
      const width = Math.min(gridWidth, Math.round(maxHeight * aspect))
      const height = Math.round(width / aspect)
      mediaRows.push([
        { item: expandedItem, aspect, featured: true, height, width },
      ])
    }
    packRows(after)
  } else {
    packRows(pageItems)
  }

  const toggleExpanded = (item) => {
    withViewTransition(() => {
      setExpandedId((current) => (current === item.id ? null : item.id))
    })
  }

  return (
    <section id="media" className="py-16 sm:py-24 bg-surface border-b border-white/10">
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
          <XFeedSection posts={tweets} isLive={tweetsLive} />
        ) : visibleMedia.length === 0 ? (
          <p className="font-mono text-xs text-neutral-500 py-12">
            Todavía no hay contenido en esta pestaña.
          </p>
        ) : (
          <>
            <div ref={gridRef} className="flex flex-col gap-4 sm:gap-6">
              {mediaRows.map((row, rowIndex) => {
                const onlyFeatured = row.length === 1 && row[0].featured
                return (
                  <div
                    key={row.map(({ item }) => item.id).join('-') || rowIndex}
                    className={`flex items-start ${narrow ? 'flex-col' : ''} ${
                      onlyFeatured && !narrow ? 'justify-center' : ''
                    }`}
                    style={{ gap }}
                  >
                    {row.map(({ item, aspect, height, width, featured }) => (
                      <MediaItem
                        key={item.id}
                        item={item}
                        aspect={aspect}
                        rowHeight={height ?? null}
                        featuredWidth={featured ? width ?? null : null}
                        expanded={Boolean(featured)}
                        onRatio={(value) =>
                          setRatios((prev) =>
                            Math.abs((prev[item.id] || 0) - value) > 0.01
                              ? { ...prev, [item.id]: value }
                              : prev,
                          )
                        }
                        onOpenImage={toggleExpanded}
                        onOpenVideo={(media) =>
                          window.open(media.videoUrl, '_blank', 'noopener,noreferrer')
                        }
                      />
                    ))}
                  </div>
                )
              })}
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
    </section>
  )
}
