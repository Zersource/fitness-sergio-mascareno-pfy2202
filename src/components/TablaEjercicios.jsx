/**
 * Tabla con los ejercicios de un entrenamiento.
 * @param {{ ejercicios: Array<{ nombre: string, series: number, repeticiones: string }> }} props
 *   "repeticiones" es texto porque puede indicar cantidad o tiempo.
 */
export default function TablaEjercicios({ ejercicios }) {
  return (
    <table className="ejercicios">
      <caption>Ejercicios</caption>
      <thead>
        <tr>
          <th scope="col">Ejercicio</th>
          <th scope="col">Series</th>
          <th scope="col">Repeticiones o tiempo</th>
        </tr>
      </thead>
      <tbody>
        {ejercicios.map((ejercicio) => (
          <tr key={ejercicio.nombre}>
            <th scope="row">{ejercicio.nombre}</th>
            <td>{ejercicio.series}</td>
            <td>{ejercicio.repeticiones}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
