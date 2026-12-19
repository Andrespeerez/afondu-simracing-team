const TREAD_ANGLES = Array.from({ length: 24 }, (_, i) => i * 15)
const SPOKE_ANGLES = Array.from({ length: 10 }, (_, i) => i * 36)

/**
 * Rueda de coche girando para indicar que un contenido aún se está cargando.
 */
export default function LoadingWheel({ size = 56, label = '', className = '' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        width={size}
        height={size}
        className="wheel-spin flex-shrink-0 drop-shadow-[0_0_10px_rgba(220,38,38,0.3)]"
      >
        {/* Cubierta */}
        <circle cx="32" cy="32" r="31" fill="#0b0b0b" stroke="#2e2e2e" strokeWidth="1.5" />
        {/* Tacos de la cubierta */}
        <g stroke="#4a4a4a" strokeWidth="2" strokeLinecap="round">
          {TREAD_ANGLES.map((angle) => (
            <line
              key={angle}
              x1="32"
              y1="2.5"
              x2="32"
              y2="7"
              transform={`rotate(${angle} 32 32)`}
            />
          ))}
        </g>
        {/* Nervio lateral */}
        <circle cx="32" cy="32" r="25" fill="none" stroke="#1f1f1f" strokeWidth="2" />
        {/* Llanta */}
        <circle cx="32" cy="32" r="21" fill="#141414" stroke="#dc2626" strokeWidth="2.5" />
        {/* Radios */}
        <g stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round">
          {SPOKE_ANGLES.map((angle) => (
            <line
              key={angle}
              x1="32"
              y1="16"
              x2="32"
              y2="26.5"
              transform={`rotate(${angle} 32 32)`}
            />
          ))}
        </g>
        {/* Buje */}
        <circle cx="32" cy="32" r="6.5" fill="#1b1b1b" stroke="#f5f5f5" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="2.2" fill="#dc2626" />
      </svg>
      {label ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500">
          {label}
        </span>
      ) : (
        <span className="sr-only">Cargando…</span>
      )}
    </div>
  )
}
