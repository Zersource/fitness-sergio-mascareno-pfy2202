import { http, graphql, HttpResponse, delay } from 'msw'
import { entrenamientos, detalles } from './datos.js'

// Fábrica de handlers: recibe la ruta base. El mismo backend simulado sirve al navegador y a Jest.
// Las esperas imitan la demora de un servidor real; las pruebas las dejan en 0.
export function crearHandlers(base, { esperaRest = 500, esperaGraphql = 600 } = {}) {
  // GraphQL solo en <base>graphql, para no interceptar ninguna otra cosa
  const api = graphql.link(`${base}graphql`)

  return [
    // REST: GET <base>api/entrenamientos -> título, duración y categoría
    http.get(`${base}api/entrenamientos`, async () => {
      await delay(esperaRest)
      return HttpResponse.json(entrenamientos)
    }),

    // GraphQL: query DetalleEntrenamiento($id) -> ejercicios, series, repeticiones y calorías
    api.query('DetalleEntrenamiento', async ({ variables }) => {
      await delay(esperaGraphql)
      const detalle = detalles[variables.id]
      if (!detalle) {
        return HttpResponse.json({ errors: [{ message: `El entrenamiento "${variables.id}" no existe.` }] })
      }
      // Un servidor GraphQL real agrega __typename y Apollo lo usa para su caché
      return HttpResponse.json({
        data: {
          entrenamiento: {
            __typename: 'Entrenamiento',
            id: variables.id,
            caloriasQuemadas: detalle.caloriasQuemadas,
            ejercicios: detalle.ejercicios.map((e) => ({ __typename: 'Ejercicio', ...e })),
          },
        },
      })
    }),
  ]
}
