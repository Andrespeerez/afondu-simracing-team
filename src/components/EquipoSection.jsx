import { useEffect, useRef, useState } from 'react'
import { useContent } from '../context/content-store'
import SectionHeading from './SectionHeading'
import LoadingWheel from './LoadingWheel'
import CircuitLines from './CircuitLines'

export default function EquipoSection() {
  const { general, loading } = useContent()
  const contentRef = useRef(null)
  const [revealed, setRevealed] = useState(false)

  // Los textos aparecen al entrar la sección en pantalla, escalonados.
  useEffect(() => {
    const node = contentRef.current
    if (!node) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const reveal = () => `equipo-reveal ${revealed ? 'equipo-reveal-in' : ''}`

  const delay = (index) => ({ animationDelay: revealed ? `${index * 90}ms` : undefined })

  return (
    <section
      id="equipo"
      className="relative py-16 sm:py-24 md:py-28 bg-team-gray border-b border-white/10 overflow-hidden"
    >
      {/* Resplandor rojo ambiental muy controlado */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] bg-brand/[0.09] blur-[120px] rounded-full" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[320px] bg-brand-dark/[0.10] blur-[110px] rounded-full" />

      {/* Trazado de circuito en rojo */}
      <CircuitLines />

      <div ref={contentRef} className="relative z-10 max-w-6xl mx-auto px-6">
        {loading.general ? (
          <LoadingWheel className="py-12 min-h-[260px]" label="Cargando contenido" />
        ) : (
          <>
            {/* Fila superior: título a la izquierda + quiénes somos a la derecha */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-12 sm:pb-14 border-b border-white/10">
              <div className="lg:col-span-4">
                <SectionHeading title="El Equipo" />
                <div
                  className={`flex items-center gap-2 mt-5 ${reveal(0)}`}
                  style={delay(0)}
                  aria-hidden="true"
                >
                  <span className="w-12 h-[2px] bg-brand" />
                  <span className="w-2 h-[2px] bg-brand/50" />
                  <span className="w-1 h-[2px] bg-brand/30" />
                </div>
                <p
                  className={`text-[11px] font-semibold tracking-[0.22em] text-neutral-400 uppercase mt-5 ${reveal(1)}`}
                  style={delay(1)}
                >
                  Afondu SimRacing
                </p>
              </div>
              <div className="lg:col-span-8 lg:pl-8 lg:border-l border-brand/40">
                <span
                  className={`text-xs font-bold tracking-[0.18em] text-red-400 uppercase block mb-4 ${reveal(2)}`}
                  style={delay(2)}
                >
                  Quiénes somos
                </span>
                <p
                  className={`text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl ${reveal(3)}`}
                  style={delay(3)}
                >
                  {general.quienes_somos}
                </p>
              </div>
            </div>

            {/* Fila inferior: dos columnas integradas en la misma estructura */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10 pt-10 sm:pt-14">
              <div className="pb-10 md:pb-0 md:pr-12">
                <div className={`flex items-center gap-3 mb-4 ${reveal(4)}`} style={delay(4)}>
                  <span className="w-2 h-2 bg-white/80 rotate-45" aria-hidden="true" />
                  <h3 className="text-xs font-bold tracking-[0.18em] text-neutral-200 uppercase">
                    Actividad actual
                  </h3>
                </div>
                <h4
                  className={`font-display italic font-bold text-3xl md:text-4xl uppercase text-white mb-3 ${reveal(5)}`}
                  style={delay(5)}
                >
                  {general.actividad_titulo || 'Assetto Corsa'}
                </h4>
                <p
                  className={`text-sm md:text-base text-neutral-300 leading-relaxed ${reveal(6)}`}
                  style={delay(6)}
                >
                  {general.actividad_actual}
                </p>
              </div>

              <div className="pt-10 md:pt-0 md:pl-12 relative">
                <div className={`flex items-center gap-3 mb-4 ${reveal(7)}`} style={delay(7)}>
                  <span
                    className="w-2 h-2 bg-brand rotate-45 shadow-[0_0_10px_rgba(220,38,38,0.9)]"
                    aria-hidden="true"
                  />
                  <h3 className="text-xs font-bold tracking-[0.18em] text-red-400 uppercase">
                    {general.proyecto_titulo || 'Proyecto'}
                  </h3>
                </div>
                <h4
                  className={`font-display italic font-bold text-3xl md:text-4xl uppercase text-white mb-3 ${reveal(8)}`}
                  style={delay(8)}
                >
                  {general.proyecto_etiqueta}
                </h4>
                <p
                  className={`text-sm md:text-base text-neutral-300 leading-relaxed ${reveal(9)}`}
                  style={delay(9)}
                >
                  {general.proyecto_texto || general.proyecto_2026}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
