// Ruta base del sitio ('/' por defecto).
// Las dos APIs simuladas viven bajo esa ruta: REST en <base>api/entrenamientos y GraphQL en <base>graphql.
export const BASE = import.meta.env?.BASE_URL ?? '/'

// Tiempo máximo de espera de una respuesta, igual para REST y GraphQL.
export const TIEMPO_MAXIMO_MS = 8000
