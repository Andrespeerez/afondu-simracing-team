// Redes sociales del equipo. Todas salen de la pestaña General de la hoja
// (claves url_discord, url_instagram y url_x) y las usan el footer y la burbuja lateral.
export const TEAM_SOCIALS = [
  { key: 'discord', label: 'Discord', field: 'url_discord', hint: 'Únete' },
  { key: 'instagram', label: 'Instagram', field: 'url_instagram' },
  { key: 'x', label: 'X', field: 'url_x' },
]

export function teamSocialLinks(general) {
  return TEAM_SOCIALS.map((social) => ({
    ...social,
    url: String(general?.[social.field] || '').trim(),
  })).filter((social) => social.url)
}
