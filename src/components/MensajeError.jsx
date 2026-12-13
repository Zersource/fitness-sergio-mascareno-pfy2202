import { Link } from 'react-router-dom'

// Muestra un error y una forma de salir: reintentar o volver a la lista.
export default function MensajeError({ titulo, mensaje, onReintentar, volver = false }) {
  return (
    <div className="error" role="alert">
      <h2>{titulo}</h2>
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
