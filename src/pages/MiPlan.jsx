import { Link } from 'react-router'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'
import { useEntrenamientos } from '../context/EntrenamientosContext'
import { usePlan } from '../context/PlanContext'
import { useTitulo } from '../hooks/useTitulo'

// Seguimiento del plan: avance, marcar como completado y quitar.
export default function MiPlan() {
  const { entrenamientos, estado, error, reintentar } = useEntrenamientos()
  const { plan, alternarCompletado, quitar } = usePlan()
  useTitulo('Mi plan')

  if (estado === 'cargando') return <Cargando mensaje="Cargando tu plan..." />
  if (estado === 'error') return <MensajeError titulo="No pudimos cargar tu plan" mensaje={error.message} onReintentar={reintentar} paginaCompleta />

  // Se descartan los registros de entrenamientos que ya no existen
  const registros = plan
    .map((registro) => ({ ...registro, entrenamiento: entrenamientos.find((e) => e.id === registro.id) }))
    .filter((registro) => registro.entrenamiento)
  const completados = registros.filter((r) => r.completado).length

  return (
    <>
      <h1>Mi plan</h1>
      {registros.length === 0 ? (
        <p>
          Aún no registras entrenamientos. <Link to="/">Ver entrenamientos disponibles</Link>
        </p>
      ) : (
        <>
          <p role="status">
            Completados: {completados} de {registros.length}
          </p>
          <progress max={registros.length} value={completados} aria-label="Avance del plan" />
          <ul className="plan">
            {registros.map(({ id, completado, entrenamiento }) => (
              <li key={id} className={completado ? 'tarjeta completado' : 'tarjeta'} data-testid="registro-plan">
                <div>
                  <h2>
                    <Link to={`/entrenamientos/${id}`}>{entrenamiento.titulo}</Link>
                  </h2>
                  <p>
                    {entrenamiento.categoria} · {entrenamiento.duracion} minutos · {completado ? 'Completado' : 'Pendiente'}
                  </p>
                </div>
                <label>
                  <input type="checkbox" checked={completado} onChange={() => alternarCompletado(id)} aria-label={`Completado: ${entrenamiento.titulo}`} /> Completado
                </label>
                <button type="button" className="boton boton-claro" onClick={() => quitar(id)} aria-label={`Quitar ${entrenamiento.titulo}`}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
