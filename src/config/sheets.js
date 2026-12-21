// Configuración central del CMS (Google Sheets publicado como CSV).
// Cada valor se puede definir con variables de entorno en Vercel o en un .env local.
// Si una URL queda vacía o falla, la web usa los CSV por defecto de public/sheets
// (generados con `npm run csv:fallback` desde src/data/fallbacks.js).
// Si tampoco hay CSV por defecto, usa los datos de src/data/fallbacks.js.

const DEFAULT_PILOTOS_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTItYkylXvGBSS6GvOVLZtDIdKShPMD4Mchl0_5MPerrGhD8InsHUUxEqlCItnLI6nVDDgmRdp1u2pc/pub?gid=1986881540&single=true&output=csv'

export const SHEETS_CONFIG = {
  // Pestaña Pilotos: slug, nombre, foto, fecha nacimiento (la edad se calcula), comunidad autónoma, año inicio competición, modalidad preferida, trayectoria (html), instagram, x...
  pilotos: import.meta.env.VITE_SHEETS_PILOTOS || DEFAULT_PILOTOS_URL,
  // Pestaña General: columnas clave, valor
  general: import.meta.env.VITE_SHEETS_GENERAL || '',
  // Pestaña Palmarés: columnas codigo, nombre, anos
  palmares: import.meta.env.VITE_SHEETS_PALMARES || '',
  // Pestaña Media: columnas tipo (foto|video), titulo, simulador, imagen, video_url, ancho (grande|normal), url_post (enlace opcional de Instagram), historia (texto opcional para la foto ampliada); video_url admite YouTube o Google Drive
  media: import.meta.env.VITE_SHEETS_MEDIA || '',
  // Pestaña Noticias X: columnas url, fecha, categoria, texto
  noticias: import.meta.env.VITE_SHEETS_NOTICIAS || '',
  // Pestaña Patrocinadores: columnas nombre, url, logo_url
  patrocinadores: import.meta.env.VITE_SHEETS_PATROCINADORES || '',
}
