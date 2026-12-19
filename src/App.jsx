import { ContentProvider } from './context/ContentProvider'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import SponsorStrip from './components/SponsorStrip'
import EquipoSection from './components/EquipoSection'
import PilotosSection from './components/PilotosSection'
import PalmaresSection from './components/PalmaresSection'
import MediaSection from './components/MediaSection'
import PatrociniosSection from './components/PatrociniosSection'
import Footer from './components/Footer'
import SocialBubble from './components/SocialBubble'

export default function App() {
  return (
    <ContentProvider>
      <div className="min-h-screen bg-carbon text-white" style={{ backgroundColor: '#080808' }}>
        <Header />

        <main>
          <HeroSection />
          <SponsorStrip />
          <EquipoSection />
          <PilotosSection />
          <PalmaresSection />
          <MediaSection />
          <PatrociniosSection />
        </main>

        <Footer />
        <SocialBubble />
      </div>
    </ContentProvider>
  )
}
