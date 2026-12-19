// Patrón propio para el fondo del modal de piloto: curvas amplias y frenadas
// rectas con nodos, en rojo, para no repetir el trazado de las secciones.
export default function ModalCircuitLines({ className = '' }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {/* Curva amplia arriba a la izquierda */}
      <path
        className="electric-line"
        d="M-40 210 C140 210 170 120 340 120 L520 120 C620 120 640 230 760 230 L900 230"
        stroke="#dc2626"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      <circle cx="900" cy="230" r="3" fill="#ef4444" fillOpacity="0.8" />

      {/* Ese y recta abajo a la derecha */}
      <path
        className="electric-line-delay"
        d="M1480 760 L1240 760 L1000 640 L880 640 L820 700 L620 700"
        stroke="#dc2626"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <circle cx="620" cy="700" r="3" fill="#ef4444" fillOpacity="0.8" />

      {/* Horquilla superior derecha */}
      <path
        d="M1080 -20 L1080 120 C1080 200 1180 220 1280 220 L1480 220"
        stroke="#dc2626"
        strokeWidth="0.7"
        strokeOpacity="0.22"
      />

      {/* Sector inferior izquierdo */}
      <path
        d="M-20 560 L160 560 L220 500 L230 500 C320 500 360 620 480 620 L560 620"
        stroke="#dc2626"
        strokeWidth="0.7"
        strokeOpacity="0.2"
      />

      {/* Marcas de paso tipo meta */}
      <path d="M900 222 L900 238" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.6" />
      <path d="M620 692 L620 708" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.6" />
      <circle cx="340" cy="120" r="2" fill="#dc2626" fillOpacity="0.5" />
      <circle cx="1240" cy="760" r="2" fill="#dc2626" fillOpacity="0.5" />
    </svg>
  )
}
