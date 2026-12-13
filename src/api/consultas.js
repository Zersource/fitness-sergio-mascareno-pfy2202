// Consulta GraphQL con los detalles adicionales de un entrenamiento.
export const TEXTO_DETALLE_ENTRENAMIENTO = `
  query DetalleEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      caloriasQuemadas
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`
