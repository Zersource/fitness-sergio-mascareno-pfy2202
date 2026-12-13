import { Link } from 'react-router-dom'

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
