import { useEffect, useState } from 'react'
import { SHEETS_CONFIG } from '../config/sheets'
import {
  FALLBACK_GENERAL,
  FALLBACK_MEDIA,
  FALLBACK_PALMARES,
  FALLBACK_SPONSORS,
  FALLBACK_TWEETS,
} from '../data/fallbacks'
import { fetchSheetRecords, getField, normalizeKey, youtubeThumbnail } from '../lib/sheets'
import { ContentContext } from './content-store'

export function ContentProvider({ children }) {
  const [general, setGeneral] = useState(FALLBACK_GENERAL)
  const [palmares, setPalmares] = useState(FALLBACK_PALMARES)
  const [mediaItems, setMediaItems] = useState(FALLBACK_MEDIA)
  const [tweets, setTweets] = useState(FALLBACK_TWEETS)
  const [tweetsLive, setTweetsLive] = useState(false)
  const [sponsors, setSponsors] = useState(FALLBACK_SPONSORS)
  const [pilots, setPilots] = useState([])
  const [pilotsError, setPilotsError] = useState('')
  // Una hoja sin URL configurada usa los datos de respaldo al instante: no muestra esqueleto.
  const [loading, setLoading] = useState(() => ({
    general: Boolean(SHEETS_CONFIG.general),
    palmares: Boolean(SHEETS_CONFIG.palmares),
    media: Boolean(SHEETS_CONFIG.media),
    noticias: Boolean(SHEETS_CONFIG.noticias),
    patrocinadores: Boolean(SHEETS_CONFIG.patrocinadores),
    pilotos: Boolean(SHEETS_CONFIG.pilotos),
  }))

  useEffect(() => {
    let cancelled = false
    const fallbackLogger = (label) => (err) => console.warn(`Usando ${label} de respaldo:`, err)
    const finishLoading = (key) => {
      if (cancelled) return
      setLoading((prev) => (prev[key] ? { ...prev, [key]: false } : prev))
    }

    // 1. Textos generales (clave -> valor)
    fetchSheetRecords(SHEETS_CONFIG.general)
      .then((rows) => {
        if (cancelled || !rows?.length) return
        const mapped = { ...FALLBACK_GENERAL }
        rows.forEach((row) => {
          const key = getField(row, 'clave').trim()
          const value = getField(row, 'valor')
          if (key && value) mapped[key] = value
        })
        setGeneral(mapped)
      })
      .catch(fallbackLogger('textos generales'))
      .finally(finishLoading('general'))

    // 2. Palmarés (codigo, nombre, anos)
    fetchSheetRecords(SHEETS_CONFIG.palmares)
      .then((rows) => {
        if (cancelled || !rows?.length) return
        const parsed = rows
          .map((row) => ({
            code: getField(row, 'codigo'),
            name: getField(row, 'nombre'),
            years: getField(row, 'anos'),
          }))
          .filter((item) => item.code && item.name)
        if (parsed.length) setPalmares(parsed)
      })
      .catch(fallbackLogger('palmarés'))
      .finally(finishLoading('palmares'))

    // 3. Media (tipo, titulo, simulador, imagen, video_url, ancho)
    fetchSheetRecords(SHEETS_CONFIG.media)
      .then((rows) => {
        if (cancelled || !rows?.length) return
        const parsed = rows
          .map((row, idx) => {
            const type = (getField(row, 'tipo') || 'foto').toLowerCase()
            const videoUrl = getField(row, 'video_url')
            const img =
              getField(row, 'imagen') || (type === 'video' ? youtubeThumbnail(videoUrl) : '')
            return {
              id: String(idx + 1),
              type,
              title: getField(row, 'titulo'),
              sim: getField(row, 'simulador'),
              img,
              videoUrl,
              wide: normalizeKey(getField(row, 'ancho')) === 'grande',
            }
          })
          .filter((item) => item.title && (item.img || item.videoUrl))
        if (parsed.length) setMediaItems(parsed)
      })
      .catch(fallbackLogger('media'))
      .finally(finishLoading('media'))

    // 4. Noticias X (url, fecha, categoria, texto)
    fetchSheetRecords(SHEETS_CONFIG.noticias)
      .then((rows) => {
        if (cancelled || !rows?.length) return
        const parsed = rows
          .map((row, idx) => ({
            id: String(idx + 1),
            url: getField(row, 'url'),
            date: getField(row, 'fecha') || 'ACTUALIDAD',
            tag: getField(row, 'categoria') || 'X · OFICIAL',
            text: getField(row, 'texto'),
          }))
          .filter((item) => item.url)
        if (parsed.length) {
          setTweets(parsed)
          setTweetsLive(true)
        }
      })
      .catch(fallbackLogger('noticias'))
      .finally(finishLoading('noticias'))

    // 5. Patrocinadores (nombre, url, logo_url)
    fetchSheetRecords(SHEETS_CONFIG.patrocinadores)
      .then((rows) => {
        if (cancelled || !rows?.length) return
        const parsed = rows
          .map((row) => ({
            name: getField(row, 'nombre'),
            url: getField(row, 'url') || '#patrocinadores',
            logoUrl: getField(row, 'logo_url'),
          }))
          .filter((item) => item.name)
        if (parsed.length) setSponsors(parsed)
      })
      .catch(fallbackLogger('patrocinadores'))
      .finally(finishLoading('patrocinadores'))

    // 6. Pilotos
    fetchSheetRecords(SHEETS_CONFIG.pilotos)
      .then((rows) => {
        if (cancelled || !rows) return
        const records = rows
          .map((row) => ({
            ...row,
            slug: getField(row, 'Slug'),
            name: getField(row, 'Nombre'),
            photo: getField(row, 'Foto'),
            age: getField(row, 'Edad'),
            bio: getField(row, 'Bibliografia HTML'),
            career: getField(row, 'Trayectoria'),
          }))
          .filter((pilot) => pilot.name && pilot.slug)
        setPilots(records)
        setPilotsError(records.length ? '' : 'No hay pilotos válidos en la hoja.')
      })
      .catch((err) => {
        if (!cancelled) {
          setPilotsError(`${err.message}. Abre esta web desde localhost o desde tu dominio.`)
        }
      })
      .finally(() => finishLoading('pilotos'))

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <ContentContext.Provider
      value={{
        general,
        palmares,
        mediaItems,
        tweets,
        tweetsLive,
        sponsors,
        pilots,
        loading,
        pilotsLoading: loading.pilotos,
        pilotsError,
      }}
    >
      {children}
    </ContentContext.Provider>
  )
}
