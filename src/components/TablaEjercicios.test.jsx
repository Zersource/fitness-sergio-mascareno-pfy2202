// Tabla con los ejercicios del detalle.
import { render, screen } from '@testing-library/react'
import TablaEjercicios from './TablaEjercicios'

it('muestra una fila por ejercicio', () => {
  render(<TablaEjercicios ejercicios={[{ nombre: 'Plancha', series: 3, repeticiones: '20 segundos' }]} />)
  expect(screen.getByRole('row', { name: 'Plancha 3 20 segundos' })).toBeInTheDocument()
})
