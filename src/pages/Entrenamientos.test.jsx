// Listado de entrenamientos (API REST).
import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { servidor } from '../mocks/server'
import { renderizarApp } from '../utilidadesPrueba'
import { BASE } from '../config'

it('lista los entrenamientos con su categoría', async () => {
  renderizarApp('/')
  expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos...')

  expect(await screen.findAllByTestId('tarjeta-entrenamiento')).toHaveLength(6)
  expect(screen.getAllByText('Fuerza')).toHaveLength(2)
})

it('muestra el error y se recupera al reintentar', async () => {
  servidor.use(http.get(`${BASE}api/entrenamientos`, () => new HttpResponse(null, { status: 500 }), { once: true }))
  const { usuario } = renderizarApp('/')

  expect(await screen.findByRole('alert')).toHaveTextContent('El servidor tuvo un problema.')
  await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))
  expect(await screen.findAllByTestId('tarjeta-entrenamiento')).toHaveLength(6)
})
