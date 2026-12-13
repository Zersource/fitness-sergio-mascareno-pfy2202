// API GraphQL simulada: detalle de un entrenamiento.
import { clienteApollo, DETALLE_ENTRENAMIENTO } from './graphql'

const consultar = (id) => clienteApollo.query({ query: DETALLE_ENTRENAMIENTO, variables: { id } })

it('entrega ejercicios, repeticiones y calorías', async () => {
  const { data } = await consultar('tren-inferior')
  expect(data.entrenamiento.caloriasQuemadas).toBe(260)
  expect(data.entrenamiento.ejercicios[0]).toMatchObject({ nombre: 'Sentadillas', series: 3, repeticiones: '12 repeticiones' })
})

it('rechaza un entrenamiento que no existe', async () => {
  await expect(consultar('nadar')).rejects.toThrow('El entrenamiento "nadar" no existe.')
})
