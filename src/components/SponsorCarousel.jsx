import { useEffect, useRef } from 'react'
import SmartImage from './SmartImage'

export default function SponsorCarousel({ sponsors, fadeFrom = 'from-carbon' }) {
  const wrapperRef = useRef(null)
  const containerRef = useRef(null)
  const itemRefs = useRef([])
  const offsetRef = useRef(0)
  const isDraggingRef = useRef(false)
  const hasDraggedRef = useRef(false)
  const startXRef = useRef(0)
  const startOffsetRef = useRef(0)
  const isPausedRef = useRef(false)

  const sponsorsCount = sponsors.length
  // Copias suficientes para que el bucle tape toda la pantalla en cualquier punto.
  const copies = sponsorsCount
    ? Math.max(
        3,
        Math.ceil((typeof window !== 'undefined' ? window.innerWidth : 1280) / (sponsorsCount * 112)) + 2,
      )
    : 3
  const extendedSponsors = Array.from({ length: copies }, () => sponsors).flat()

  useEffect(() => {
    const container = containerRef.current
    const wrapper = wrapperRef.current
    if (!container || !wrapper || !sponsorsCount) return undefined

    const speed = 0.6
    let animationFrameId = null
    let visible = true
    let singleSetWidth = 0
    let centers = []
    let viewportHalf = window.innerWidth / 2

    // Las posiciones solo se miden al montar y cuando cambia algún tamaño,
    // nunca dentro del bucle de animación.
    const measure = () => {
      const firstOfNextSet = itemRefs.current[sponsorsCount]
      const firstOfSet = itemRefs.current[0]
      singleSetWidth =
        firstOfNextSet && firstOfSet
          ? firstOfNextSet.offsetLeft - firstOfSet.offsetLeft
          : container.scrollWidth / copies
      centers = itemRefs.current.map((el) => (el ? el.offsetLeft + el.offsetWidth / 2 : 0))
      viewportHalf = window.innerWidth / 2
    }

    const updateLoop = () => {
      if (!isDraggingRef.current && !isPausedRef.current && singleSetWidth > 0) {
        offsetRef.current -= speed
      }

      if (singleSetWidth > 0) {
        while (offsetRef.current <= -singleSetWidth) offsetRef.current += singleSetWidth
        while (offsetRef.current > 0) offsetRef.current -= singleSetWidth
      }

      container.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`

      itemRefs.current.forEach((el, index) => {
        if (!el) return
        const visualCenter = (centers[index] ?? 0) + offsetRef.current
        const distFromCenter = Math.abs(viewportHalf - visualCenter)
        const norm = Math.min(distFromCenter / (window.innerWidth * 0.48), 1)

        const scale = 1 - norm * 0.2
        const opacity = 1 - norm * 0.65

        el.style.transform = `scale(${scale.toFixed(3)})`
        el.style.opacity = opacity.toFixed(3)
      })

      animationFrameId = requestAnimationFrame(updateLoop)
    }

    const start = () => {
      if (animationFrameId === null) animationFrameId = requestAnimationFrame(updateLoop)
    }

    const stop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId)
        animationFrameId = null
      }
    }

    measure()
    offsetRef.current = -singleSetWidth
    if (visible) start()

    // Pausa la animación cuando el carrusel está fuera de la pantalla.
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) start()
        else stop()
      },
      { rootMargin: '120px' },
    )
    intersectionObserver.observe(wrapper)

    // Remide si cambian los tamaños de los logos al cargarse.
    const resizeObserver = new ResizeObserver(() => measure())
    itemRefs.current.forEach((el) => {
      if (el) resizeObserver.observe(el)
    })

    let resizeTimer = null
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        measure()
        if (visible) start()
      }, 150)
    }
    window.addEventListener('resize', onResize)

    return () => {
      stop()
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [sponsorsCount, copies])

  const handlePointerDown = (event) => {
    isDraggingRef.current = true
    hasDraggedRef.current = false
    startXRef.current = event.pageX || event.touches?.[0]?.pageX || 0
    startOffsetRef.current = offsetRef.current
  }

  const handlePointerMove = (event) => {
    if (!isDraggingRef.current) return
    const x = event.pageX || event.touches?.[0]?.pageX || 0
    const delta = x - startXRef.current
    if (Math.abs(delta) > 5) hasDraggedRef.current = true
    offsetRef.current = startOffsetRef.current + delta
  }

  const handlePointerUp = () => {
    isDraggingRef.current = false
  }

  const handleItemClick = (event) => {
    if (hasDraggedRef.current) event.preventDefault()
  }

  return (
    <div
      ref={wrapperRef}
      className="relative w-full overflow-hidden py-2 sm:py-3 select-none cursor-grab active:cursor-grabbing"
      onMouseEnter={() => {
        isPausedRef.current = true
      }}
      onMouseLeave={() => {
        isPausedRef.current = false
        isDraggingRef.current = false
      }}
      onMouseDown={handlePointerDown}
      onMouseMove={handlePointerMove}
      onMouseUp={handlePointerUp}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
    >
      <div className={`pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 bg-gradient-to-r ${fadeFrom} to-transparent z-10`} />
      <div className={`pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 bg-gradient-to-l ${fadeFrom} to-transparent z-10`} />

      <div ref={containerRef} className="flex items-center will-change-transform">
        {extendedSponsors.map((sponsor, idx) => (
          <div
            key={idx}
            ref={(el) => {
              itemRefs.current[idx] = el
            }}
            className="flex-shrink-0 w-28 sm:w-40 px-2 sm:px-3 transition-colors"
          >
            <a
              href={sponsor.url || '#patrocinadores'}
              target="_blank"
              rel="noopener noreferrer"
              draggable="false"
              onClick={handleItemClick}
              title={`Visitar ${sponsor.name}`}
              className="group relative flex items-center justify-center h-12 sm:h-16 p-1 text-center"
            >
              {sponsor.logoUrl ? (
                <SmartImage
                  src={sponsor.logoUrl}
                  alt={sponsor.name}
                  wheelSize={28}
                  className="h-9 sm:h-11 w-auto max-w-[100px] sm:max-w-[150px] object-contain opacity-85 group-hover:opacity-100 transition-opacity"
                />
              ) : (
                <span className="font-display italic font-extrabold text-base sm:text-xl tracking-wider uppercase text-white group-hover:text-brand transition-colors">
                  {sponsor.name}
                </span>
              )}
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
