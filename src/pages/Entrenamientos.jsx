import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento'
import { useEntrenamientos } from '../context/EntrenamientosContext'
import { useTitulo } from '../hooks/useTitulo'

export default function Entrenamientos() {
  const { entrenamientos, estado, error, reintentar } = useEntrenamientos()
  useTitulo('Entrenamientos')

  return (
    <>
      <h1>Entrenamientos disponibles</h1>
      {estado === 'cargando' && <Cargando mensaje="Cargando entrenamientos..." />}
      {estado === 'error' && <MensajeError titulo="No pudimos cargar los entrenamientos" mensaje={error.message} onReintentar={reintentar} />}
      {estado === 'listo' && (
        <ul className="grilla">
          {entrenamientos.map((entrenamiento) => (
            <li key={entrenamiento.id}>
              <TarjetaEntrenamiento entrenamiento={entrenamiento} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
