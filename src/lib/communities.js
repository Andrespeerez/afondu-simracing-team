// Bandera de cada comunidad autónoma (archivos en public/flags).
// Se busca por nombre normalizado: sin tildes, sin mayúsculas y sin signos.

const FLAGS = {
  andalucia: 'andalucia',
  aragon: 'aragon',
  asturias: 'asturias',
  principadodeasturias: 'asturias',
  baleares: 'baleares',
  islasbaleares: 'baleares',
  illesbalears: 'baleares',
  balears: 'baleares',
  canarias: 'canarias',
  islascanarias: 'canarias',
  cantabria: 'cantabria',
  castillalamancha: 'castilla-la-mancha',
  castillayleon: 'castilla-y-leon',
  cataluna: 'cataluna',
  catalunya: 'cataluna',
  catalonia: 'cataluna',
  comunidadvalenciana: 'comunidad-valenciana',
  comunitatvalenciana: 'comunidad-valenciana',
  valencia: 'comunidad-valenciana',
  paisvalenciano: 'comunidad-valenciana',
  extremadura: 'extremadura',
  galicia: 'galicia',
  larioja: 'la-rioja',
  rioja: 'la-rioja',
  madrid: 'madrid',
  comunidaddemadrid: 'madrid',
  murcia: 'murcia',
  regiondemurcia: 'murcia',
  navarra: 'navarra',
  comunidadforaldenavarra: 'navarra',
  paisvasco: 'pais-vasco',
  euskadi: 'pais-vasco',
  euskalherria: 'pais-vasco',
  ceuta: 'ceuta',
  melilla: 'melilla',
}

function normalize(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

export function communityFlagUrl(name) {
  const slug = FLAGS[normalize(name)]
  return slug ? `/flags/${slug}.svg` : ''
}
