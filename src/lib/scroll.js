// Navegación fluida entre secciones sin cambiar la URL (sin añadir /#seccion).
const HEADER_OFFSET = 80

export function scrollToSection(id) {
  const target = String(id || '').replace(/^#/, '')
  if (!target) return
  const node = target === 'inicio' ? null : document.getElementById(target)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const top = node ? node.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET : 0
  window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' })
}

export function handleSectionLink(event, href) {
  if (!href || !href.startsWith('#')) return
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }
  event.preventDefault()
  scrollToSection(href)
}
