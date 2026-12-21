# Afondu SimRacing

Web del equipo de SimRacing hecha con React, Vite y Tailwind CSS 4.

## Desarrollo local

```bash
npm install
npm run dev
```

## Contenidos desde Google Sheets (CMS)

La web lee los contenidos de un Google Sheets publicado como CSV. Cada pestaña se configura con una variable de entorno:

| Variable | Pestaña | Columnas |
| --- | --- | --- |
| `VITE_SHEETS_PILOTOS` | Pilotos | `Slug`, `Nombre`, `Foto`, `Fecha Nacimiento`, `Año Inicio Competicion`, `Comunidad Autónoma`, `Modalidad Preferida`, `Trayectoria` (HTML), `Instagram`, `X`, `TikTok`, `Facebook`, `Twitch`, `Youtube`. La edad se calcula con `Fecha Nacimiento` (DD/MM/AAAA o AAAA-MM-DD). El orden de las columnas no importa: se leen por su nombre. |
| `VITE_SHEETS_GENERAL` | General | `clave`, `valor` (`hero_subtitulo`, `hero_descripcion`, `hero_video`, `quienes_somos`, `actividad_titulo`, `actividad_actual`, `proyecto_titulo`, `proyecto_etiqueta`, `proyecto_texto`, `email_contacto`, `url_discord`, `url_instagram`, `url_x`) |
| `VITE_SHEETS_PALMARES` | Palmarés | `codigo`, `nombre`, `anos` |
| `VITE_SHEETS_MEDIA` | Media | `tipo` (`foto`/`video`), `titulo`, `simulador`, `imagen`, `video_url`, `ancho` (`grande`/`normal`, ya no se usa), `url_post` (enlace opcional de Instagram), `historia` (texto opcional que acompaña a la foto ampliada), `ancho_px`, `alto_px` (dimensiones reales en píxeles, para colocar la imagen sin saltos) |
| `VITE_SHEETS_NOTICIAS` | Noticias X | `url`, `fecha`, `categoria`, `texto` |
| `VITE_SHEETS_PATROCINADORES` | Patrocinadores | `nombre`, `url`, `logo_url` |

Pasos para publicar una pestaña en Google Sheets:

1. Abre la hoja y entra en **Archivo → Compartir → Publicar en la web**.
2. Elige la pestaña y el formato **Valores separados por comas (.csv)**.
3. Copia la URL y pégala en la variable de entorno correspondiente.

Si falta una URL, la hoja publicada falla o llega vacía, se usan los CSV por defecto de `public/sheets/` (`general.csv`, `palmares.csv`, `media.csv`, `noticias.csv`, `patrocinadores.csv`, `pilotos.csv`). Se generan desde `src/data/fallbacks.js` con `npm run csv:fallback`. La URL de pilotos trae un valor por defecto en `src/config/sheets.js`. Si tampoco se puede leer el CSV por defecto, quedan los datos de `src/data/fallbacks.js`.

En Media, `url_post` es opcional: si contiene una URL de `instagram.com` (por ejemplo, la cuenta del equipo), la imagen ampliada muestra el botón "Ver publicación de Instagram" y la abre directamente en una pestaña nueva. Si está vacío o no es una URL de Instagram, el botón no aparece. `historia` es opcional: es un párrafo libre que se muestra debajo del título en la imagen ampliada; respeta los saltos de línea.

`hero_video` es la URL directa del vídeo de fondo del hero (un MP4). Por ejemplo, un archivo adjunto de una release de GitHub: `https://github.com/<usuario>/<repo>/releases/download/<etiqueta>/<archivo>.mp4`; el repositorio debe ser público y el archivo puede pesar hasta 2 GB. El hero reproduce el vídeo con `<video>` silenciado, en bucle y a pantalla completa, sin controles. En Media, `video_url` y `imagen` también aceptan enlaces de YouTube o Google Drive: si `imagen` queda vacía y `video_url` es de Drive, se usa la miniatura de Drive.

Copia `.env.example` a `.env` para configurarlo en local. En Vercel, añade las mismas variables en **Project Settings → Environment Variables** y vuelve a desplegar.

## Imágenes de la galería

`npm run gallery:optimize` reduce las imágenes de `public/gallery/` a un máximo de 1600 px de ancho en WebP (sobrescribe los originales). `npm run csv:fallback` regenera los CSV por defecto de `public/sheets/` a partir de `src/data/fallbacks.js`.
