// Tiempo máximo de la API GraphQL: una red colgada no deja la pantalla cargando para siempre.
import { delay, graphql } from 'msw'
import { servidor } from '../mocks/server'
import { TIEMPO_MAXIMO_MS } from '../config'
import { clienteApollo, DETALLE_ENTRENAMIENTO, fetchConTiempoMaximo } from './graphql'

afterEach(() => jest.useRealTimers())

it('corta la espera si el servidor GraphQL no responde', async () => {
  jest.useFakeTimers({ doNotFake: ['nextTick', 'queueMicrotask', 'setImmediate'] })
  servidor.use(
    graphql.query('DetalleEntrenamiento', async () => {
      await delay('infinite')
    }),
  )
  const verificacion = expect(clienteApollo.query({ query: DETALLE_ENTRENAMIENTO, variables: { id: 'estiramientos' } })).rejects.toMatchObject({
    networkError: { tipo: 'tiempo' },
  })
  await jest.advanceTimersByTimeAsync(TIEMPO_MAXIMO_MS)
  await verificacion
})

it('respeta la cancelación que pide quien llama', async () => {
  const control = new AbortController()
  const pedido = fetchConTiempoMaximo('http://localhost/graphql', { method: 'POST', body: '{}', signal: control.signal })
  control.abort()
  await expect(pedido).rejects.toHaveProperty('name', 'AbortError')
})
