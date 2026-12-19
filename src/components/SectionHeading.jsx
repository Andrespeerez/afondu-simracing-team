export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <div>
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display italic font-extrabold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white">
        {title}
      </h2>
      <div className="w-12 h-1 bg-brand mt-4"></div>
      {children}
    </div>
  )
}
