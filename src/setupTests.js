// Configuración común a todas las pruebas. Jest la carga antes de cada archivo *.test.
import '@testing-library/jest-dom' // Aserciones como toBeInTheDocument()
import { cleanup } from '@testing-library/react'
import { clienteApollo } from './api/graphql'
import { servidor } from './mocks/server'

// Un pedido sin respuesta simulada se rechaza con error: nada sale a una red real.
beforeAll(() => servidor.listen({ onUnhandledRequest: 'error' }))

afterEach(async () => {
  cleanup() // Desmonta lo que dibujó la prueba
  localStorage.clear() // Cada prueba parte sin plan guardado
  servidor.resetHandlers() // Quita las respuestas de error que haya agregado la prueba
  servidor.events.removeAllListeners()
  await clienteApollo.clearStore() // Cada prueba parte con la caché de Apollo vacía
})

afterAll(() => servidor.close())
