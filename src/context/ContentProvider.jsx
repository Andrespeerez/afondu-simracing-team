import { useEffect, useState } from 'react'
import { SHEETS_CONFIG } from '../config/sheets'
import {
  FALLBACK_GENERAL,
  FALLBACK_MEDIA,
  FALLBACK_PALMARES,
  FALLBACK_SPONSORS,
  FALLBACK_TWEETS,
} from '../data/fallbacks'
import {
  ageFromBirthDate,
  dateSortKey,
  fetchSheetRecords,
  getField,
  getFirstField,
  instagramPostUrl,
  normalizeKey,
  socialUrl,
  videoThumbnail,
} from '../lib/sheets'
import { ContentContext } from './content-store'

// CSV por defecto (public/sheets). Se usan si la variable VITE_SHEETS_* no existe
// o si la hoja publicada falla o llega vacía.
const FALLBACK_CSV = {
  general: 'sheets/general.csv',
  palmares: 'sheets/palmares.csv',
  media: 'sheets/media.csv',
  noticias: 'sheets/noticias.csv',
  patrocinadores: 'sheets/patrocinadores.csv',
  pilotos: 'sheets/pilotos.csv',
}
const fallbackCsvUrl = (key) => `${import.meta.env.BASE_URL}${FALLBACK_CSV[key]}`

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
    // Lee la hoja publicada; si no hay URL, falla o viene vacía, usa el CSV por defecto.
    const loadSheet = (key) => {
      const { [key]: url } = SHEETS_CONFIG
      const fallback = () =>
        fetchSheetRecords(fallbackCsvUrl(key)).then((rows) => {
          if (rows?.length) return rows
          throw new Error(`El CSV por defecto ${FALLBACK_CSV[key]} está vacío.`)
        })
      if (!url) return fallback()
      return fetchSheetRecords(url)
        .then((rows) => (rows?.length ? rows : fallback()))
        .catch((err) => {
          console.warn(`Hoja "${key}" no disponible, usando CSV por defecto:`, err)
          return fallback()
        })
    }

    // 1. Textos generales (clave -> valor)
    loadSheet('general')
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
    loadSheet('palmares')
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

    // 3. Media (tipo, titulo, simulador, imagen, video_url, ancho, url_post, historia, ancho_px, alto_px)
    loadSheet('media')
      .then((rows) => {
        if (cancelled || !rows?.length) return
        const parsed = rows
          .map((row, idx) => {
            const type = (getField(row, 'tipo') || 'foto').toLowerCase()
            const videoUrl = getField(row, 'video_url')
            const img =
              getField(row, 'imagen') || (type === 'video' ? videoThumbnail(videoUrl) : '')
            return {
              id: String(idx + 1),
              type,
              title: getField(row, 'titulo'),
              sim: getField(row, 'simulador'),
              img,
              videoUrl,
              wide: normalizeKey(getField(row, 'ancho')) === 'grande',
              urlPost: instagramPostUrl(getField(row, 'url_post')),
              story: getField(row, 'historia'),
              width: Number(getField(row, 'ancho_px')) || 0,
              height: Number(getField(row, 'alto_px')) || 0,
            }
          })
          .filter((item) => item.title && (item.img || item.videoUrl))
        if (parsed.length) setMediaItems(parsed)
      })
      .catch(fallbackLogger('media'))
      .finally(finishLoading('media'))

    // 4. Noticias X (url, fecha, categoria, texto)
    loadSheet('noticias')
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
        // Más recientes primero; las fechas no interpretables quedan al final en su orden.
        parsed.sort((a, b) => dateSortKey(b.date) - dateSortKey(a.date))
        if (parsed.length) {
          setTweets(parsed)
          setTweetsLive(true)
        }
      })
      .catch(fallbackLogger('noticias'))
      .finally(finishLoading('noticias'))

    // 5. Patrocinadores (nombre, url, logo_url)
    loadSheet('patrocinadores')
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
    loadSheet('pilotos')
      .then((rows) => {
        if (cancelled || !rows) return
        const records = rows
          .map((row) => {
            const birthDate = getFirstField(row, [
              'Fecha Nacimiento',
              'Fecha de Nacimiento',
              'Fecha nacimiento',
            ])
            const age = ageFromBirthDate(birthDate)
            return {
              ...row,
              slug: getField(row, 'Slug'),
              name: getField(row, 'Nombre'),
              photo: getField(row, 'Foto'),
              // La edad se calcula con la fecha de nacimiento; no hay columna Edad.
              age: age === null ? '' : String(age),
              bio: getField(row, 'Bibliografia HTML'),
              career: getField(row, 'Trayectoria'),
              birthDate,
              community: getFirstField(row, ['Comunidad Autónoma', 'Comunidad Autonoma', 'Comunidad']),
              startYear: getFirstField(row, [
                'Año Inicio Competición',
                'Ano Inicio Competicion',
                'Año inicio competición',
                'Inicio competición',
              ]),
              modality: getFirstField(row, ['Modalidad Preferida', 'Modalidad preferida', 'Modalidad']),
              // Solo se guardan las redes con valor: las vacías no se muestran en la ficha.
              socials: [
                ['instagram', 'Instagram'],
                ['x', 'X'],
                ['youtube', 'YouTube'],
                ['tiktok', 'TikTok'],
                ['facebook', 'Facebook'],
                ['twitch', 'Twitch'],
              ]
                .map(([key, label]) => ({ key, url: socialUrl(key, getField(row, label)) }))
                .filter((item) => item.url),
            }
          })
          .filter((pilot) => pilot.name && pilot.slug)
        // Orden aleatorio en cada carga para no favorecer siempre a los mismos pilotos.
        for (let i = records.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          ;[records[i], records[j]] = [records[j], records[i]]
        }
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
