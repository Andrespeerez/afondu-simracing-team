import SmartImage from './SmartImage'

/**
 * Ficha del bento. En la galería de fotos, `rowHeight` fija la altura de la imagen
 * y `aspect` reparte el ancho de la fila. En vídeos, `spanClass` coloca cada pieza
 * en la cuadrícula y la imagen rellena la celda; en móvil se usa `aspect` como
 * proporción real. Al pulsar una foto se abre la vista ampliada sobre el bento.
 */
export default function MediaItem({
  item,
  aspect = 1.6,
  rowHeight = null,
  spanClass = '',
  onRatio,
  onOpenImage,
}) {
  const isVideo = item.type === 'video'
  const isVideoLink = isVideo && Boolean(item.videoUrl)
  const Wrapper = isVideoLink ? 'a' : 'figure'
  const wrapperProps = isVideoLink
    ? { href: item.videoUrl, target: '_blank', rel: 'noopener noreferrer' }
    : {
        role: 'button',
        tabIndex: 0,
        'aria-label': `Ampliar ${item.title}`,
        onClick: () => onOpenImage(item),
        onKeyDown: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onOpenImage(item)
          }
        },
      }

  const figureStyle = rowHeight
    ? { flexGrow: aspect, flexBasis: 0, minWidth: 0 }
    : undefined

  return (
    <Wrapper
      {...wrapperProps}
      style={figureStyle}
      className={`${rowHeight ? '' : 'w-full'} ${spanClass} flex flex-col group cursor-pointer bg-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand`}
    >
      <div
        className={`relative overflow-hidden w-full ${
          isVideo && !rowHeight ? 'sm:flex-1 sm:min-h-0' : ''
        }`}
        style={rowHeight ? { height: rowHeight } : { aspectRatio: aspect }}
      >
        <SmartImage
          src={item.img}
          alt={item.title}
          wheelSize={40}
          onLoad={(event) => {
            const { naturalWidth, naturalHeight } = event.currentTarget
            if (naturalWidth && naturalHeight) onRatio?.(naturalWidth / naturalHeight)
          }}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
        {!isVideo && (
          <span className="media-vignette pointer-events-none absolute inset-0" aria-hidden="true" />
        )}
        {isVideo && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="px-4 py-2 bg-brand text-white font-mono text-xs uppercase tracking-widest">
              Ver vídeo ↗
            </span>
          </div>
        )}
      </div>
      <figcaption className="shrink-0 pt-3 flex items-center justify-between gap-4 text-xs border-b border-white/10 pb-3">
        <span className="font-medium text-white group-hover:text-brand transition-colors">
          {item.title}
        </span>
        <span className="font-mono text-neutral-500 shrink-0">{item.sim}</span>
      </figcaption>
    </Wrapper>
  )
}
