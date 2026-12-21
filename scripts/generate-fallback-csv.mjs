// Genera los CSV por defecto (public/sheets/*.csv) a partir de src/data/fallbacks.js.
// Se usan como respaldo cuando una hoja publicada no está configurada o falla.
// Ejecutar con: npm run csv:fallback

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  FALLBACK_GENERAL,
  FALLBACK_MEDIA,
  FALLBACK_PALMARES,
  FALLBACK_SPONSORS,
  FALLBACK_TWEETS,
} from '../src/data/fallbacks.js'

const OUT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../public/sheets')

function cell(value) {
  const text = String(value ?? '')
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

function toCsv(headers, rows) {
  const lines = [headers.map(cell).join(',')]
  rows.forEach((row) => lines.push(row.map(cell).join(',')))
  return `${lines.join('\n')}\n`
}

const files = {
  'general.csv': toCsv(
    ['clave', 'valor'],
    Object.entries(FALLBACK_GENERAL).map(([key, value]) => [key, value]),
  ),
  'palmares.csv': toCsv(
    ['codigo', 'nombre', 'anos'],
    FALLBACK_PALMARES.map((item) => [item.code, item.name, item.years]),
  ),
  'media.csv': toCsv(
    [
      'tipo',
      'titulo',
      'simulador',
      'imagen',
      'video_url',
      'ancho',
      'url_post',
      'historia',
      'ancho_px',
      'alto_px',
    ],
    FALLBACK_MEDIA.map((item) => [
      item.type,
      item.title,
      item.sim,
      item.img,
      item.videoUrl,
      item.wide ? 'grande' : 'normal',
      item.urlPost || '',
      item.story || '',
      item.width || '',
      item.height || '',
    ]),
  ),
  'noticias.csv': toCsv(
    ['url', 'fecha', 'categoria', 'texto'],
    FALLBACK_TWEETS.map((item) => [item.url, item.date, item.tag, item.text]),
  ),
  'patrocinadores.csv': toCsv(
    ['nombre', 'url', 'logo_url'],
    FALLBACK_SPONSORS.map((item) => [item.name, item.url, item.logoUrl]),
  ),
  // Los pilotos reales vienen de la hoja publicada; este CSV solo define las columnas.
  'pilotos.csv': toCsv(
    [
      'Slug',
      'Nombre',
      'Foto',
      'Fecha Nacimiento',
      'Año Inicio Competicion',
      'Comunidad Autónoma',
      'Modalidad Preferida',
      'Trayectoria',
      'Instagram',
      'X',
      'TikTok',
      'Facebook',
      'Twitch',
      'Youtube',
    ],
    [],
  ),
}

await mkdir(OUT_DIR, { recursive: true })
for (const [name, content] of Object.entries(files)) {
  await writeFile(resolve(OUT_DIR, name), content, 'utf8')
  console.log(`Generado public/sheets/${name}`)
}
