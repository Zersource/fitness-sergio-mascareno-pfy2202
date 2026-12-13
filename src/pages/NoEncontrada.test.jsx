// Dirección inexistente.
import { screen } from '@testing-library/react'
import { renderizarApp } from '../utilidadesPrueba'

it('ofrece volver al inicio', async () => {
  const { usuario } = renderizarApp('/no-existe')
  expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()

  await usuario.click(screen.getByRole('link', { name: 'Volver al inicio' }))
  expect(screen.getByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument()
})
