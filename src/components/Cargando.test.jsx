// Indicador de carga.
import { render, screen } from '@testing-library/react'
import Cargando from './Cargando'

it('anuncia el mensaje de carga', () => {
  render(<Cargando mensaje="Cargando..." />)
  expect(screen.getByRole('status')).toHaveTextContent('Cargando...')
})
