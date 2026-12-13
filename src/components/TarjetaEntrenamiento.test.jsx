// Tarjeta del listado.
import { screen } from '@testing-library/react'
import TarjetaEntrenamiento from './TarjetaEntrenamiento'
import { renderizarConPlan } from '../utilidadesPrueba'

it('muestra título, duración, categoría y el enlace al detalle', () => {
  renderizarConPlan(<TarjetaEntrenamiento entrenamiento={{ id: 'x', titulo: 'Trote', duracion: 25, categoria: 'Cardio' }} />)

  expect(screen.getByRole('heading', { name: 'Trote' })).toBeInTheDocument()
  expect(screen.getByText('Duración: 25 minutos')).toBeInTheDocument()
  expect(screen.getByText('Cardio')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Ver detalle de Trote' })).toHaveAttribute('href', '/entrenamientos/x')
})
