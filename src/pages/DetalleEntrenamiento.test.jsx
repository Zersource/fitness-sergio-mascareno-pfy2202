// Detalle: datos REST más ejercicios y calorías desde GraphQL.
import { screen } from '@testing-library/react'
import { graphql, http, HttpResponse } from 'msw'
import { servidor } from '../mocks/server'
import { renderizarApp } from '../utilidadesPrueba'

it('muestra ejercicios, repeticiones y calorías', async () => {
  renderizarApp('/entrenamientos/tren-inferior')

  expect(await screen.findByText('260 kcal')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Fuerza de tren inferior' })).toBeInTheDocument()
  expect(screen.getByRole('row', { name: 'Sentadillas 3 12 repeticiones' })).toBeInTheDocument()
})

it('avisa si el entrenamiento no existe', async () => {
  renderizarApp('/entrenamientos/nadar')
  expect(await screen.findByRole('alert')).toHaveTextContent('No tenemos un entrenamiento llamado "nadar".')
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
  servidor.use(http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 })))
  renderizarApp('/entrenamientos/tren-inferior')
  expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar el entrenamiento')
})
