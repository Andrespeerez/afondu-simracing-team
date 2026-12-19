import { useContent } from '../context/content-store'
import SponsorCarousel from './SponsorCarousel'
import LoadingWheel from './LoadingWheel'

export default function PatrociniosSection() {
  const { sponsors, loading } = useContent()

  return (
    <section id="patrocinadores" aria-label="Patrocinadores" className="py-8 sm:py-12 bg-carbon">
      {loading.patrocinadores ? (
        <div className="flex items-center justify-center h-16 sm:h-20">
          <LoadingWheel size={32} />
        </div>
      ) : (
        <SponsorCarousel sponsors={sponsors} fadeFrom="from-carbon" />
      )}
    </section>
  )
}
