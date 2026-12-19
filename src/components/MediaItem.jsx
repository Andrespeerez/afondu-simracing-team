import SmartImage from './SmartImage'

/**
 * Ficha del bento. En escritorio, `rowHeight` fija la altura de la imagen de la fila
 * y `aspect` reparte el ancho. En móvil se usa `aspect` como proporción real.
 * Si está `expanded`, la pieza se muestra centrada y a mayor tamaño dentro del bento.
 */
export default function MediaItem({
  item,
  aspect = 1.6,
  rowHeight = null,
  featuredWidth = null,
  expanded = false,
  onRatio,
  onOpenImage,
  onOpenVideo,
}) {
  const isVideo = item.type === 'video'

  const figureStyle = expanded && featuredWidth
    ? { width: featuredWidth, maxWidth: '100%', flex: 'none', viewTransitionName: `media-${item.id}` }
    : rowHeight
      ? {
          flexGrow: aspect,
          flexBasis: 0,
          minWidth: 0,
          viewTransitionName: `media-${item.id}`,
        }
      : { viewTransitionName: `media-${item.id}` }

  return (
    <figure
      onClick={() => (isVideo && item.videoUrl ? onOpenVideo(item) : onOpenImage(item))}
      style={figureStyle}
      className={`${expanded || rowHeight ? '' : 'w-full'} group cursor-pointer bg-neutral-900 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
    >
      <div
        className="relative overflow-hidden w-full"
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
        {isVideo && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="px-4 py-2 bg-brand text-white font-mono text-xs uppercase tracking-widest">
              Ver vídeo ↗
            </span>
          </div>
        )}
        {expanded && !isVideo && (
          <span className="absolute top-3 right-3 px-2.5 py-1.5 bg-carbon/85 border border-white/15 text-white font-mono text-[10px] uppercase tracking-widest">
            Cerrar ✕
          </span>
        )}
      </div>
      <figcaption className="pt-3 flex items-center justify-between gap-4 text-xs border-b border-white/10 pb-3">
        <span className="font-medium text-white group-hover:text-brand transition-colors">
          {item.title}
        </span>
        <span className="font-mono text-neutral-500 shrink-0">{item.sim}</span>
      </figcaption>
    </figure>
  )
}
