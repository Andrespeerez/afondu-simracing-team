import SmartImage from './SmartImage'

/**
 * Ficha del bento. En escritorio, `rowHeight` fija la altura de la imagen de la fila
 * y `aspect` reparte el ancho. En móvil se usa `aspect` como proporción real.
 * Al pulsar una foto se abre la vista ampliada sobre el bento sin mover el resto.
 */
export default function MediaItem({
  item,
  aspect = 1.6,
  rowHeight = null,
  featured = false,
  onRatio,
  onOpenImage,
}) {
  const isVideo = item.type === 'video'
  const isVideoLink = isVideo && Boolean(item.videoUrl)
  const Wrapper = isVideoLink ? 'a' : 'figure'
  const wrapperProps = isVideoLink
    ? { href: item.videoUrl, target: '_blank', rel: 'noopener noreferrer' }
    : { onClick: () => onOpenImage(item) }

  // En el bento de videos, la pieza destacada ocupa dos columnas y dos filas en
  // escritorio; las pequeñas se apilan a su lado sin dejar huecos.
  const figureStyle = rowHeight
    ? { flexGrow: aspect, flexBasis: 0, minWidth: 0 }
    : undefined

  return (
    <Wrapper
      {...wrapperProps}
      style={figureStyle}
      className={`${rowHeight ? '' : 'w-full'} ${
        featured ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2 flex flex-col' : 'flex flex-col'
      } group cursor-pointer bg-neutral-900`}
    >
      <div
        className={`relative overflow-hidden w-full ${
          featured ? 'aspect-video lg:aspect-auto lg:flex-1 lg:min-h-0' : ''
        }`}
        style={
          rowHeight
            ? { height: rowHeight }
            : featured
              ? undefined
              : { aspectRatio: aspect }
        }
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
      <figcaption className="pt-3 flex items-center justify-between gap-4 text-xs border-b border-white/10 pb-3">
        <span className="font-medium text-white group-hover:text-brand transition-colors">
          {item.title}
        </span>
        <span className="font-mono text-neutral-500 shrink-0">{item.sim}</span>
      </figcaption>
    </Wrapper>
  )
}
