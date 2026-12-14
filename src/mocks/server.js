// Servidor simulado para las pruebas (Jest). Usa los MISMOS handlers que el navegador (browser.js),
// así las dos integraciones con el backend, REST y GraphQL, responden con MSW también en las pruebas.
import { setupServer } from 'msw/node'
import { crearHandlers } from './handlers.js'
import { BASE } from '../config.js'

export const servidor = setupServer(...crearHandlers(BASE, { esperaRest: 0, esperaGraphql: 0 }))
