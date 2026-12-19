import { useState } from 'react'
import { useContent } from '../context/content-store'

const PAGE_SIZE = 8

export default function XFeedSection({ posts }) {
  const { general } = useContent()
  const [page, setPage] = useState(0)
  const xUrl = String(general.url_x || 'https://x.com/afondusimracing').trim()
  const handle = xUrl.replace(/\/+$/, '').split('/').pop() || 'afondusimracing'

  const total = posts?.length || 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const safePage = Math.min(page, totalPages - 1)

  if (!total) {
    return (
      <p className="text-sm text-neutral-500 py-12">Todavía no hay novedades publicadas.</p>
    )
  }

  const pagePosts = posts.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE)
  const [featured, ...rest] = pagePosts

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
        <h3 className="font-display italic font-bold text-2xl sm:text-3xl uppercase text-white leading-none">
          Lo último en X
        </h3>
        <a
          href={xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-neutral-400 hover:text-white transition-colors underline-offset-4 hover:underline"
        >
          Seguir a @{handle}
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-10">
        <a
          href={featured.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col sm:col-span-2 pl-6 sm:pl-8 border-l-2 border-brand py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <div className="flex items-center gap-3 text-sm text-neutral-400 mb-4">
            {featured.tag && <span className="text-brand font-medium">{featured.tag}</span>}
            {featured.tag && <span className="text-neutral-600">·</span>}
            <span>{featured.date}</span>
          </div>
          <p className="text-2xl sm:text-[28px] md:text-[30px] leading-snug text-neutral-100 group-hover:text-white transition-colors whitespace-pre-line">
            {featured.text}
          </p>
          <span className="inline-flex items-center gap-2 mt-6 text-sm text-neutral-400 group-hover:text-brand transition-colors">
            Ver en X
            <span className="inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </span>
        </a>

        {rest.map((post, idx) => (
          <a
            key={post.id || idx}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col border-t border-white/10 hover:border-brand pt-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
              {post.tag && <span className="text-brand font-medium">{post.tag}</span>}
              {post.tag && <span className="text-neutral-700">·</span>}
              <span>{post.date}</span>
            </div>
            <p className="text-base leading-relaxed text-neutral-300 group-hover:text-white transition-colors whitespace-pre-line">
              {post.text}
            </p>
            <span className="inline-flex items-center gap-2 mt-4 text-sm text-neutral-400 group-hover:text-brand transition-colors">
              Ver en X
              <span className="inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </span>
          </a>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => setPage(safePage - 1)}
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
            onClick={() => setPage(safePage + 1)}
            disabled={safePage === totalPages - 1}
            className="px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.15em] border border-white/20 text-white hover:border-brand hover:text-brand disabled:opacity-30 disabled:pointer-events-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Siguiente →
          </button>
        </div>
      )}
    </div>
  )
}
