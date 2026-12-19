import { useContent } from '../context/content-store'
import SectionHeading from './SectionHeading'
import LoadingWheel from './LoadingWheel'

export default function EquipoSection() {
  const { general, loading } = useContent()

  return (
    <section id="equipo" className="py-16 sm:py-24 bg-carbon border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <SectionHeading title="El Equipo" />
          </div>

          {loading.general ? (
            <div className="md:col-span-8">
              <LoadingWheel className="py-10 min-h-[260px]" label="Cargando contenido" />
            </div>
          ) : (
            <div className="md:col-span-8 space-y-10 text-neutral-300 leading-relaxed">
              <div>
                <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-3">
                  <span className="text-brand mr-2">//</span>
                  Quiénes somos
                </h3>
                <p className="text-base">{general.quienes_somos}</p>
              </div>

              <div className="pt-8 border-t border-white/10 grid sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-3">
                    Actividad actual
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {general.actividad_actual}
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-3 flex items-center gap-2">
                    Proyecto 2026
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-brand text-white">
                      iRacing
                    </span>
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {general.proyecto_2026}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
