import { useContent } from '../context/content-store'

export default function Footer() {
  const { general } = useContent()

  return (
    <footer id="contacto" className="bg-brand text-white">
      <div className="max-w-6xl mx-auto px-6 py-14 sm:py-24">
        <div className="grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/80 mb-4">
              ¿Hablamos?
            </p>
            <h2 className="font-display italic font-extrabold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight leading-[0.95] mb-4 sm:mb-5">
              Contacto
            </h2>
            <p className="text-white/90 text-sm sm:text-lg max-w-xl leading-relaxed">
              Para consultas de patrocinio, prensa o información del equipo, escríbenos.
            </p>
          </div>

          <div className="md:col-span-4 md:text-right">
            <a
              href={`mailto:${general.email_contacto}`}
              className="inline-block bg-carbon hover:bg-black text-white font-semibold text-xs uppercase tracking-[0.18em] px-7 py-4 transition-colors"
            >
              Escríbenos
            </a>
            <a
              href={`mailto:${general.email_contacto}`}
              className="block mt-5 font-mono text-sm text-white hover:text-black transition-colors underline underline-offset-8 decoration-white/60"
            >
              {general.email_contacto}
            </a>
          </div>
        </div>
      </div>

      <div className="bg-brand-dark">
        <div className="max-w-6xl mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
          <div className="flex items-center gap-3">
            <img
              src="/casco_no_fondo_letras.webp"
              alt="Logo de Afondu SimRacing"
              className="h-11 w-auto"
            />
            <span>© {new Date().getFullYear()} Afondu SimRacing.</span>
          </div>
          <div className="flex items-center gap-6 uppercase tracking-widest">
            <a
              href={general.url_discord}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Discord
            </a>
            <a
              href={general.url_instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Instagram
            </a>
            <a
              href={general.url_x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
