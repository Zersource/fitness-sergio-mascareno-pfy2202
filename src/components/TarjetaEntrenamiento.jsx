import { Link } from 'react-router'

/**
 * Tarjeta de un entrenamiento del listado.
 * @param {{ entrenamiento: { id: string, titulo: string, duracion: number, categoria: string } }} props
 *   La duración va en minutos.
 */
export default function TarjetaEntrenamiento({ entrenamiento }) {
  const { id, titulo, duracion, categoria } = entrenamiento

  return (
    <article className="tarjeta" data-testid="tarjeta-entrenamiento">
      <p className="categoria">{categoria}</p>
      <h2>{titulo}</h2>
      <p>Duración: {duracion} minutos</p>
      <Link className="boton" to={`/entrenamientos/${id}`} aria-label={`Ver detalle de ${titulo}`}>
        Ver detalle
      </Link>
    </article>
  )
}
