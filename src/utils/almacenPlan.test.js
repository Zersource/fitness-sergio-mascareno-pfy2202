// Guardado del plan en el navegador.
import { CLAVE_PLAN, guardarPlan, leerPlan } from './almacenPlan'

it('guarda y vuelve a leer el plan', () => {
  guardarPlan([{ id: 'estiramientos', completado: true }])
  expect(leerPlan()).toEqual([{ id: 'estiramientos', completado: true }])
})

it.each(['{dañado', '{"id":"x"}', 'null'])('parte vacío si lo guardado es %s', (texto) => {
  localStorage.setItem(CLAVE_PLAN, texto)
  expect(leerPlan()).toEqual([])
})

it('descarta los registros incompletos', () => {
  localStorage.setItem(CLAVE_PLAN, JSON.stringify([null, { id: 1 }, { id: 'a', completado: false }]))
  expect(leerPlan()).toEqual([{ id: 'a', completado: false }])
})

it('no falla si el navegador no permite guardar', () => {
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('sin espacio')
  })
  expect(() => guardarPlan([])).not.toThrow()
})
