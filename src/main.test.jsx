// Punto de entrada: entrega a "iniciar" la función que dibuja la aplicación.
import { act, screen } from '@testing-library/react'
import { iniciar } from './arranque'

jest.mock('./arranque', () => ({ iniciar: jest.fn() }))
jest.mock('./App.css', () => ({}))

it('dibuja la aplicación dentro de #root', async () => {
  document.body.innerHTML = '<div id="root"></div>'
  await import('./main')

  const [dibujar] = iniciar.mock.calls[0]
  await act(async () => dibujar())

  expect(screen.getByRole('navigation', { name: 'Menú principal' })).toBeInTheDocument()
})
