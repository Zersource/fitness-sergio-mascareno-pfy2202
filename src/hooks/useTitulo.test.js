// Título de la pestaña.
import { renderHook } from '@testing-library/react'
import { useTitulo } from './useTitulo'

it('antepone el nombre de la página', () => {
  renderHook(() => useTitulo('Mi plan'))
  expect(document.title).toBe('Mi plan | Seguimiento de Entrenamientos')
})

it('deja solo el nombre del sitio si no hay página', () => {
  renderHook(() => useTitulo())
  expect(document.title).toBe('Seguimiento de Entrenamientos')
})
