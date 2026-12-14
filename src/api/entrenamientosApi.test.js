// Cliente REST: respuesta correcta y cada tipo de error, simulados con MSW.
import { http, HttpResponse, delay } from 'msw'
import { servidor } from '../mocks/server'
import { listarEntrenamientos } from './entrenamientosApi'
import { BASE } from '../config'

const responder = (resolver) => servidor.use(http.get(`${BASE}api/entrenamientos`, resolver))

describe('listarEntrenamientos', () => {
  afterEach(() => jest.useRealTimers())

  it('entrega título, duración y categoría', async () => {
    const lista = await listarEntrenamientos()
    expect(lista).toHaveLength(6)
    expect(lista[0]).toMatchObject({ titulo: 'Caminata por intervalos', duracion: 30, categoria: 'Cardio' })
  })

  it.each([
    [500, 'El servidor tuvo un problema. Intenta de nuevo.'],
    [404, 'No se encontraron los entrenamientos.'],
  ])('informa el error HTTP %i', async (status, mensaje) => {
    responder(() => new HttpResponse(null, { status }))
    await expect(listarEntrenamientos()).rejects.toMatchObject({ tipo: 'http', estado: status, message: mensaje })
  })

  it('informa una falla de red', async () => {
    responder(() => HttpResponse.error())
    await expect(listarEntrenamientos()).rejects.toMatchObject({ tipo: 'red' })
  })

  it.each([
    ['no es JSON', () => new HttpResponse('<html>')],
    ['no es una lista', () => HttpResponse.json({})],
  ])('informa una respuesta que %s', async (_caso, resolver) => {
    responder(resolver)
    await expect(listarEntrenamientos()).rejects.toMatchObject({ tipo: 'formato' })
  })

  it('corta la espera si el servidor no responde', async () => {
    // Reloj simulado de Jest: la prueba no espera los 8 segundos reales
    jest.useFakeTimers({ doNotFake: ['nextTick', 'queueMicrotask', 'setImmediate'] })
    responder(async () => {
      await delay('infinite')
    })
    const pedido = expect(listarEntrenamientos()).rejects.toMatchObject({ tipo: 'tiempo' })
    await jest.advanceTimersByTimeAsync(8000)
    await pedido
  })

  it('se cancela sin convertirlo en un error de la API', async () => {
    const control = new AbortController()
    const pedido = listarEntrenamientos({ signal: control.signal })
    control.abort()
    await expect(pedido).rejects.toHaveProperty('name', 'AbortError')
  })
})
