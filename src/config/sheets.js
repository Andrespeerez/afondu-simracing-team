// Configuración central del CMS (Google Sheets publicado como CSV).
// Cada valor se puede definir con variables de entorno en Vercel o en un .env local.
// Si una URL queda vacía, la web usa los datos de respaldo de src/data/fallbacks.js.

const DEFAULT_PILOTOS_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTItYkylXvGBSS6GvOVLZtDIdKShPMD4Mchl0_5MPerrGhD8InsHUUxEqlCItnLI6nVDDgmRdp1u2pc/pub?gid=1986881540&single=true&output=csv'

export const SHEETS_CONFIG = {
  // Pestaña Pilotos: slug, nombre, foto, edad, bibliografia html, trayectoria, instagram, x...
  pilotos: import.meta.env.VITE_SHEETS_PILOTOS || DEFAULT_PILOTOS_URL,
  // Pestaña General: columnas clave, valor
  general: import.meta.env.VITE_SHEETS_GENERAL || '',
  // Pestaña Palmarés: columnas codigo, nombre, anos
  palmares: import.meta.env.VITE_SHEETS_PALMARES || '',
  // Pestaña Media: columnas tipo (foto|video), titulo, simulador, imagen, video_url, ancho (grande|normal)
  media: import.meta.env.VITE_SHEETS_MEDIA || '',
  // Pestaña Noticias X: columnas url, fecha, categoria, texto
  noticias: import.meta.env.VITE_SHEETS_NOTICIAS || '',
  // Pestaña Patrocinadores: columnas nombre, url, logo_url
  patrocinadores: import.meta.env.VITE_SHEETS_PATROCINADORES || '',
}
