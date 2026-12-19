import { useContent } from '../context/content-store'
import SponsorCarousel from './SponsorCarousel'
import LoadingWheel from './LoadingWheel'

export default function SponsorStrip() {
  const { sponsors, loading } = useContent()

  return (
    <section aria-label="Patrocinadores" className="py-3 sm:py-5 bg-surface">
      {loading.patrocinadores ? (
        <div className="flex items-center justify-center h-16 sm:h-20">
          <LoadingWheel size={32} />
        </div>
      ) : (
        <SponsorCarousel sponsors={sponsors} fadeFrom="from-surface" />
      )}
    </section>
  )
}
