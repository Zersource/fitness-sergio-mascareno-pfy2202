import { Link } from 'react-router'

/**
 * Muestra un error y una forma de salir: reintentar o volver a la lista.
 * @param {{ titulo: string, mensaje: string, onReintentar?: () => void, volver?: boolean, paginaCompleta?: boolean }} props
 *   "paginaCompleta" deja el título como encabezado principal cuando el error es todo el contenido.
 */
export default function MensajeError({ titulo, mensaje, onReintentar, volver = false, paginaCompleta = false }) {
  const Titulo = paginaCompleta ? 'h1' : 'h2'

  return (
    <div className="error" role="alert">
      <Titulo>{titulo}</Titulo>
      <p>{mensaje}</p>
      <div className="acciones">
        {onReintentar && (
          <button type="button" className="boton" onClick={onReintentar}>
            Reintentar
          </button>
        )}
        {volver && (
          <Link to="/" className="boton boton-claro">
            Ver todos los entrenamientos
          </Link>
        )}
      </div>
    </div>
  )
}
