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
| `VITE_SHEETS_PILOTOS` | Pilotos | `Slug`, `Nombre`, `Foto`, `Edad`, `Bibliografia HTML`, `Trayectoria`, `Instagram`, `X`, `YouTube`, `TikTok`, `Facebook`, `Twitch` |
| `VITE_SHEETS_GENERAL` | General | `clave`, `valor` (`hero_subtitulo`, `hero_descripcion`, `hero_youtube_id`, `quienes_somos`, `actividad_actual`, `proyecto_2026`, `email_contacto`, `url_discord`, `url_instagram`, `url_x`) |
| `VITE_SHEETS_PALMARES` | Palmarés | `codigo`, `nombre`, `anos` |
| `VITE_SHEETS_MEDIA` | Media | `tipo` (`foto`/`video`), `titulo`, `simulador`, `imagen`, `video_url`, `ancho` (`grande`/`normal`) |
| `VITE_SHEETS_NOTICIAS` | Noticias X | `url`, `fecha`, `categoria`, `texto` |
| `VITE_SHEETS_PATROCINADORES` | Patrocinadores | `nombre`, `url`, `logo_url` |

Pasos para publicar una pestaña en Google Sheets:

1. Abre la hoja y entra en **Archivo → Compartir → Publicar en la web**.
2. Elige la pestaña y el formato **Valores separados por comas (.csv)**.
3. Copia la URL y pégala en la variable de entorno correspondiente.

Si falta una URL, se usan los datos de respaldo de `src/data/fallbacks.js`. La URL de pilotos trae un valor por defecto en `src/config/sheets.js`.

Copia `.env.example` a `.env` para configurarlo en local. En Vercel, añade las mismas variables en **Project Settings → Environment Variables** y vuelve a desplegar.
