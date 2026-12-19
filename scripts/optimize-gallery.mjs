// Reduce las imágenes de public/gallery a un máximo de 1600 px de ancho en WebP.
// Uso: npm run gallery:optimize
// Las imágenes originales se sobrescriben; guarda una copia antes si las necesitas a máxima calidad.

import { readdir, readFile, stat, writeFile } from 'node:fs/promises'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const GALLERY_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../public/gallery')
const MAX_WIDTH = 1600
const QUALITY = 78

const files = (await readdir(GALLERY_DIR)).filter((name) => extname(name).toLowerCase() === '.webp')

for (const name of files) {
  const file = join(GALLERY_DIR, name)
  const input = await readFile(file)
  const meta = await sharp(input).metadata()

  if (meta.width <= MAX_WIDTH) {
    console.log(`${name}: ya está optimizada (${Math.round(input.length / 1024)} KB, ${meta.width}x${meta.height})`)
    continue
  }

  const buffer = await sharp(input)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toBuffer()

  const after = await sharp(buffer).metadata()
  await writeFile(file, buffer)
  console.log(
    `${name}: ${meta.width}x${meta.height} ${Math.round(input.length / 1024)} KB -> ${after.width}x${after.height} ${Math.round(buffer.length / 1024)} KB`,
  )
}
