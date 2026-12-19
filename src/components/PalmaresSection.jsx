import { useContent } from '../context/content-store'
import SectionHeading from './SectionHeading'
import LoadingWheel from './LoadingWheel'

export default function PalmaresSection() {
  const { palmares, loading } = useContent()

  return (
    <section id="palmares" className="py-16 sm:py-24 bg-team-gray border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <SectionHeading title="Palmarés">
              <p className="text-sm text-neutral-400 mt-4">
                Participación y resultados oficiales en certámenes nacionales virtuales.
              </p>
            </SectionHeading>
          </div>

          <div className="md:col-span-8">
            {loading.palmares ? (
              <LoadingWheel className="min-h-[260px] py-10" label="Cargando palmarés" />
            ) : (
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {palmares.map((item, index) => (
                <div
                  key={`${item.code}-${index}`}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/[0.02] px-2 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                    <span className="font-display italic font-bold text-2xl text-white w-24">
                      {item.code}
                    </span>
                    <span className="text-sm text-neutral-400">{item.name}</span>
                  </div>
                  <span className="font-mono text-xs text-neutral-300 tracking-wider">
                    {item.years}
                  </span>
                </div>
              ))}
            </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
