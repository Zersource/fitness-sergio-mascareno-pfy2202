// Acciones del plan: registrar, completar y quitar.
import { act, renderHook } from '@testing-library/react'
import { PlanProvider, usePlan } from './PlanContext'

it('registra una sola vez, alterna el estado y quita', () => {
  const { result } = renderHook(usePlan, { wrapper: PlanProvider })

  act(() => result.current.registrar('a'))
  act(() => result.current.registrar('a'))
  act(() => result.current.registrar('b'))
  expect(result.current.plan).toHaveLength(2)

  act(() => result.current.alternarCompletado('a'))
  expect(result.current.plan[0]).toEqual({ id: 'a', completado: true })
  expect(result.current.plan[1].completado).toBe(false)

  act(() => result.current.quitar('a'))
  expect(result.current.plan).toEqual([{ id: 'b', completado: false }])
})

it('avisa si se usa fuera de su proveedor', () => {
  jest.spyOn(console, 'error').mockImplementation(() => {})
  expect(() => renderHook(usePlan)).toThrow('usePlan debe usarse dentro de PlanProvider')
})
