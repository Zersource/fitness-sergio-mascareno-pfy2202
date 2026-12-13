// Mensaje de error y sus salidas.
import { screen } from '@testing-library/react'
import MensajeError from './MensajeError'
import { renderizarConPlan } from '../utilidadesPrueba'

it('permite reintentar y volver a la lista', async () => {
  const reintentar = jest.fn()
  const { usuario } = renderizarConPlan(<MensajeError titulo="Falló" mensaje="Detalle" onReintentar={reintentar} volver />)

  await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))
  expect(reintentar).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('link', { name: 'Ver todos los entrenamientos' })).toHaveAttribute('href', '/')
})

it('sin opciones muestra solo el mensaje', () => {
  renderizarConPlan(<MensajeError titulo="Falló" mensaje="Detalle" />)
  expect(screen.getByRole('alert')).toHaveTextContent('Detalle')
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
})
