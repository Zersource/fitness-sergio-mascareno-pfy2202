// Seguimiento del plan.
import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { servidor } from '../mocks/server'
import { CLAVE_PLAN, leerPlan } from '../utils/almacenPlan'
import { renderizarApp } from '../utilidadesPrueba'
import { BASE } from '../config'

const conPlan = (plan) => localStorage.setItem(CLAVE_PLAN, JSON.stringify(plan))

it('sin registros invita a ver los entrenamientos', async () => {
  renderizarApp('/mi-plan')
  expect(await screen.findByRole('link', { name: 'Ver entrenamientos disponibles' })).toBeInTheDocument()
})

it('marca como completado, desmarca y quita', async () => {
  conPlan([
    { id: 'estiramientos', completado: false },
    { id: 'tren-superior', completado: false },
    { id: 'ya-no-existe', completado: true },
  ])
  const { usuario } = renderizarApp('/mi-plan')

  expect(await screen.findByText('Completados: 0 de 2')).toBeInTheDocument()
  const casilla = screen.getByRole('checkbox', { name: 'Completado: Estiramientos guiados' })

  await usuario.click(casilla)
  expect(screen.getByText('Completados: 1 de 2')).toBeInTheDocument()
  expect(leerPlan()[0].completado).toBe(true)

  await usuario.click(casilla)
  expect(screen.getByText('Completados: 0 de 2')).toBeInTheDocument()

  await usuario.click(screen.getByRole('button', { name: 'Quitar Estiramientos guiados' }))
  expect(screen.getByText('Completados: 0 de 1')).toBeInTheDocument()
  expect(screen.getAllByTestId('registro-plan')).toHaveLength(1)
})

it('muestra el error si no se puede cargar la lista', async () => {
  servidor.use(http.get(`${BASE}api/entrenamientos`, () => new HttpResponse(null, { status: 500 })))
  renderizarApp('/mi-plan')
  expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar tu plan')
})
