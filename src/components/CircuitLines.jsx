// Líneas rojas finas con quiebros secos y nodos, estilo trazado de circuito.
export default function CircuitLines({ className = '' }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      viewBox="0 0 1440 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="electric-line"
        d="M-20 130 L260 130 L320 70 L560 70"
        stroke="#dc2626"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      <circle cx="560" cy="70" r="3" fill="#ef4444" fillOpacity="0.8" />
      <path
        className="electric-line-delay"
        d="M900 520 L1080 520 L1160 440 L1460 440"
        stroke="#dc2626"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      <circle cx="900" cy="520" r="3" fill="#ef4444" fillOpacity="0.8" />
      <path
        d="M1100 0 L1100 180 L1220 300 L1460 300"
        stroke="#dc2626"
        strokeWidth="0.7"
        strokeOpacity="0.22"
      />
    </svg>
  )
}
