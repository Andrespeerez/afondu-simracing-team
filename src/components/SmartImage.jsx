import { useState } from 'react'
import LoadingWheel from './LoadingWheel'

/**
 * Imagen que muestra la rueda de carga mientras descarga.
 * El contenedor padre debe tener posición relative para centrar la rueda.
 */
export default function SmartImage({
  src,
  alt = '',
  className = '',
  wheelSize = 40,
  loading = 'lazy',
  decoding = 'async',
  onLoad,
  ...rest
}) {
  const [loadedSrc, setLoadedSrc] = useState(null)
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src || failedSrc === src) return null

  const isLoading = loadedSrc !== src

  return (
    <>
      {isLoading && (
        <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <LoadingWheel size={wheelSize} />
        </span>
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        style={isLoading ? { visibility: 'hidden' } : undefined}
        onLoad={(event) => {
          setLoadedSrc(src)
          onLoad?.(event)
        }}
        onError={() => setFailedSrc(src)}
        className={className}
        {...rest}
      />
    </>
  )
}
