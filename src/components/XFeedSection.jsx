export default function XFeedSection({ posts, isLive }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-6 border-b border-white/10">
        <span className="font-mono text-xs text-neutral-400">
          {isLive
            ? '● SINCRONIZADO CON GOOGLE SHEETS'
            : '● DATOS DE MUESTRA (AÑADE TU URL EN VITE_SHEETS_NOTICIAS)'}
        </span>
        <a
          href="https://x.com/afondusimracing"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-white hover:text-brand uppercase tracking-wider transition-colors"
        >
          Seguir @afondusimracing →
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, idx) => (
          <a
            key={post.id || idx}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between border border-white/15 bg-carbon hover:border-brand p-6 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                <span className="font-mono text-[11px] uppercase tracking-wider text-brand">
                  {post.tag || 'X · OFICIAL'}
                </span>
                <span className="font-mono text-[11px] text-neutral-500">{post.date}</span>
              </div>

              <p className="text-sm text-neutral-200 leading-relaxed mb-6">
                {post.text || 'Ver publicación completa en X'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-mono text-neutral-400 group-hover:text-white transition-colors">
              <span>@afondusimracing</span>
              <span className="group-hover:text-brand transition-colors">Abrir en X ↗</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
