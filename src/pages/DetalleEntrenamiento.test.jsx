// Detalle: datos REST más ejercicios y calorías desde GraphQL.
import { screen } from '@testing-library/react'
import { ErrorApi } from '../api/errores'
import { graphql, http, HttpResponse } from 'msw'
import { servidor } from '../mocks/server'
import { renderizarApp } from '../utilidadesPrueba'
import { BASE } from '../config'

const fetchReal = (...args) => fetchOriginal(...args)
let fetchOriginal
beforeEach(() => {
  fetchOriginal = window.fetch
})

it('muestra ejercicios, repeticiones y calorías', async () => {
  renderizarApp('/entrenamientos/tren-inferior')

  expect(await screen.findByText('260 kcal')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Fuerza de tren inferior' })).toBeInTheDocument()
  expect(screen.getByRole('row', { name: 'Sentadillas 3 12 repeticiones' })).toBeInTheDocument()
})

it('avisa si el entrenamiento no existe', async () => {
  renderizarApp('/entrenamientos/nadar')
  expect(await screen.findByRole('alert')).toHaveTextContent('No tenemos un entrenamiento llamado "nadar".')
  expect(screen.getByRole('heading', { level: 1, name: 'Entrenamiento no encontrado' })).toBeInTheDocument()
})

it.each([
  ['la red falla', () => HttpResponse.error(), 'No se pudo conectar con el servidor.'],
  ['GraphQL devuelve un error', () => HttpResponse.json({ errors: [{ message: 'Sin datos.' }] }), 'Sin datos.'],
])('si %s, lo informa y permite reintentar', async (_caso, resolver, mensaje) => {
  servidor.use(graphql.query('DetalleEntrenamiento', resolver, { once: true }))
  const { usuario } = renderizarApp('/entrenamientos/tren-inferior')

  expect(await screen.findByRole('alert')).toHaveTextContent(mensaje)
  await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))
  expect(await screen.findByText('260 kcal')).toBeInTheDocument()
})

it('informa si no se puede cargar la lista', async () => {
  servidor.use(http.get(`${BASE}api/entrenamientos`, () => new HttpResponse(null, { status: 500 })))
  renderizarApp('/entrenamientos/tren-inferior')
  expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar el entrenamiento')
})

it('muestra el aviso de demora cuando GraphQL supera el tiempo máximo', async () => {
  // El corte por tiempo se prueba en graphqlTiempo.test.js; aquí se revisa lo que ve la persona
  jest.spyOn(window, 'fetch').mockImplementation((url, opciones) =>
    String(url).endsWith('graphql') ? Promise.reject(new ErrorApi('El servidor tardó demasiado en responder.', { tipo: 'tiempo' })) : fetchReal(url, opciones),
  )
  renderizarApp('/entrenamientos/tren-inferior')
  expect(await screen.findByRole('alert')).toHaveTextContent('El servidor tardó demasiado en responder.')
})
