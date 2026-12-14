// Carga de entrenamientos desde la API REST.
import { renderHook, waitFor } from '@testing-library/react'
import { EntrenamientosProvider, useEntrenamientos } from './EntrenamientosContext'
import { registrarPedidos } from '../utilidadesPrueba'
import { BASE } from '../config'

it('pide la lista una vez y la comparte', async () => {
  const pedidos = registrarPedidos()
  const { result } = renderHook(useEntrenamientos, { wrapper: EntrenamientosProvider })

  expect(result.current.estado).toBe('cargando')
  await waitFor(() => expect(result.current.estado).toBe('listo'))
  expect(result.current.entrenamientos).toHaveLength(6)
  expect(pedidos).toEqual([`GET ${BASE}api/entrenamientos`])
})

it('avisa si se usa fuera de su proveedor', () => {
  jest.spyOn(console, 'error').mockImplementation(() => {})
  expect(() => renderHook(useEntrenamientos)).toThrow('useEntrenamientos debe usarse dentro de EntrenamientosProvider')
})
