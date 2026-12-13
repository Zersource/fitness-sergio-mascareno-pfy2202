import { Link } from 'react-router-dom'
import { useTitulo } from '../hooks/useTitulo'

export default function NoEncontrada() {
  useTitulo('Página no encontrada')

  return (
    <>
      <h1>Página no encontrada</h1>
      <p>La dirección que buscas no existe.</p>
      <Link to="/" className="boton">
        Volver al inicio
      </Link>
    </>
  )
}
