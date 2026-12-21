// Utilidades para leer y normalizar los CSV publicados de Google Sheets.

export function parseCSV(text) {
  const rows = []
  let row = []
  let value = ''
  let quoted = false

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        value += '"'
        i++
      } else if (ch === '"') {
        quoted = false
      } else {
        value += ch
      }
    } else if (ch === '"') {
      quoted = true
    } else if (ch === ',') {
      row.push(value)
      value = ''
    } else if (ch === '\n') {
      row.push(value.replace(/\r$/, ''))
      if (row.some((cell) => cell.trim() !== '')) rows.push(row)
      row = []
      value = ''
    } else {
      value += ch
    }
  }

  row.push(value.replace(/\r$/, ''))
  if (row.some((cell) => cell.trim() !== '')) rows.push(row)

  if (!rows.length) return []
  const headers = rows[0].map((h) => h.trim().replace(/^\uFEFF/, ''))
  return rows.slice(1).map((cells) => {
    const item = {}
    headers.forEach((header, index) => {
      item[header] = (cells[index] || '').trim()
    })
    return item
  })
}

export function normalizeKey(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

export function getField(row, wanted) {
  const key = normalizeKey(wanted)
  const found = Object.keys(row).find((name) => normalizeKey(name) === key)
  return found ? row[found] : ''
}

// Devuelve el primer campo con valor de entre varios nombres posibles de columna.
export function getFirstField(row, names) {
  for (const name of names) {
    const value = getField(row, name)
    if (value) return value
  }
  return ''
}

export async function fetchSheetRecords(url) {
  if (!url) return null
  const separator = url.includes('?') ? '&' : '?'
  const response = await fetch(`${url}${separator}t=${Date.now()}`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const csv = await response.text()
  if (csv.trim().startsWith('<')) throw new Error('Google Sheets no devolvió CSV.')
  return parseCSV(csv)
}

const MONTHS = {
  ene: 0,
  jan: 0,
  feb: 1,
  mar: 2,
  abr: 3,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  ago: 7,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dic: 11,
  dec: 11,
}

// Convierte fechas de la hoja (ISO, DD/MM/AAAA o "14 NOV") en una clave numérica
// para ordenar de más reciente a más antigua. Devuelve -Infinity si no se entiende.
export function dateSortKey(rawValue) {
  const value = String(rawValue || '').trim()
  if (!value) return -Infinity
  const now = new Date()
  let year
  let month
  let day
  let match = value.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/)
  if (match) {
    year = Number(match[1])
    month = Number(match[2]) - 1
    day = Number(match[3])
  } else if ((match = value.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/))) {
    day = Number(match[1])
    month = Number(match[2]) - 1
    year = Number(match[3])
    if (year < 100) year += 2000
  } else if ((match = value.match(/^(\d{1,2})\s*(?:de\s*)?([a-zA-Z]{3,})(?:\s+(\d{4}))?/))) {
    month = MONTHS[match[2].slice(0, 3).toLowerCase()]
    day = Number(match[1])
    year = match[3] ? Number(match[3]) : now.getFullYear()
  } else if ((match = value.match(/^([a-zA-Z]{3,})\s+(\d{1,2})(?:,?\s*(\d{4}))?/))) {
    month = MONTHS[match[1].slice(0, 3).toLowerCase()]
    day = Number(match[2])
    year = match[3] ? Number(match[3]) : now.getFullYear()
  }
  if (month === undefined || !day || !year) return -Infinity
  return Date.UTC(year, month, day)
}

// Calcula la edad a partir de la fecha de nacimiento (AAAA-MM-DD o DD/MM/AAAA).
export function ageFromBirthDate(rawValue) {
  const value = String(rawValue || '').trim()
  if (!value) return null
  let day
  let month
  let year
  let match = value.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/)
  if (match) {
    year = Number(match[1])
    month = Number(match[2]) - 1
    day = Number(match[3])
  } else if ((match = value.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/))) {
    day = Number(match[1])
    month = Number(match[2]) - 1
    year = Number(match[3])
  } else {
    return null
  }
  const birth = new Date(year, month, day)
  if (birth.getFullYear() !== year || birth.getMonth() !== month || birth.getDate() !== day) {
    return null
  }
  const now = new Date()
  let age = now.getFullYear() - year
  if (now.getMonth() < month || (now.getMonth() === month && now.getDate() < day)) age -= 1
  return age >= 0 && age < 130 ? age : null
}

export function socialUrl(platform, rawValue) {
  const value = String(rawValue || '').trim()
  if (!value) return ''
  if (/^https?:\/\//i.test(value)) return value
  const clean = value.replace(/^@/, '')
  const paths = {
    instagram: `https://www.instagram.com/${clean}`,
    x: `https://x.com/${clean}`,
    youtube: `https://www.youtube.com/${clean}`,
    tiktok: `https://www.tiktok.com/@${clean}`,
    facebook: `https://www.facebook.com/${clean}`,
    twitch: `https://www.twitch.tv/${clean}`,
  }
  return paths[platform] || value
}

export function instagramPostUrl(rawValue) {
  const value = String(rawValue || '').trim()
  if (!/^https?:\/\//i.test(value)) return ''
  try {
    const url = new URL(value)
    const host = url.hostname.replace(/^www\./, '').toLowerCase()
    if (host !== 'instagram.com' && !host.endsWith('.instagram.com')) return ''
  } catch {
    return ''
  }
  return value
}

export function driveFileId(value) {
  const text = String(value || '').trim()
  if (!text) return ''
  const match = text.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?(?:export=\w+&)?id=)([A-Za-z0-9_-]+)/,
  )
  return match ? match[1] : ''
}

export function driveViewUrl(value) {
  const id = driveFileId(value)
  return id ? `https://drive.google.com/file/d/${id}/view` : ''
}

// Miniatura para la ficha de Media: vale para YouTube y para Google Drive.
export function videoThumbnail(url) {
  const match = String(url || '').match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/,
  )
  if (match) return `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`
  const id = driveFileId(url)
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1280` : ''
}
