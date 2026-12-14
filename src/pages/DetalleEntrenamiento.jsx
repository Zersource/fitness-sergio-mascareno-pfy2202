import { Link, useParams } from 'react-router'
import { useQuery } from '@apollo/client'
import { DETALLE_ENTRENAMIENTO } from '../api/graphql'
import BotonPlan from '../components/BotonPlan'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'
import TablaEjercicios from '../components/TablaEjercicios'
import { useEntrenamientos } from '../context/EntrenamientosContext'
import { useTitulo } from '../hooks/useTitulo'

// Mensaje para la persona a partir de un error de Apollo (de red o devuelto por la API GraphQL)
function mensajeDeError(error) {
  if (error.graphQLErrors?.length) return error.graphQLErrors[0].message
  if (error.networkError?.tipo === 'tiempo') return error.networkError.message
  return 'No se pudo conectar con el servidor. Intenta de nuevo.'
}

// Ejercicios y calorías: se piden a la API GraphQL
function Detalles({ id }) {
  const { data, loading, error, refetch } = useQuery(DETALLE_ENTRENAMIENTO, {
    variables: { id },
    notifyOnNetworkStatusChange: true,
  })

  if (loading) return <Cargando mensaje="Cargando ejercicios..." />
  if (error) return <MensajeError titulo="No pudimos cargar los ejercicios" mensaje={mensajeDeError(error)} onReintentar={() => refetch()} />

  return (
    <>
      <p className="calorias">
        Calorías quemadas: <strong>{data.entrenamiento.caloriasQuemadas} kcal</strong>
      </p>
      <TablaEjercicios ejercicios={data.entrenamiento.ejercicios} />
    </>
  )
}

export default function DetalleEntrenamiento() {
  const { entrenamientoId } = useParams()
  const { entrenamientos, estado, error, reintentar } = useEntrenamientos()
  const entrenamiento = entrenamientos.find((e) => e.id === entrenamientoId)
  useTitulo(entrenamiento ? entrenamiento.titulo : 'Detalle')

  if (estado === 'cargando') return <Cargando mensaje="Cargando entrenamiento..." />
  if (estado === 'error') return <MensajeError titulo="No pudimos cargar el entrenamiento" mensaje={error.message} onReintentar={reintentar} volver paginaCompleta />
  if (!entrenamiento) {
    return <MensajeError titulo="Entrenamiento no encontrado" mensaje={`No tenemos un entrenamiento llamado "${entrenamientoId}".`} volver paginaCompleta />
  }

  return (
    <>
      <p>
        <Link to="/">← Todos los entrenamientos</Link>
      </p>
      <p className="categoria">{entrenamiento.categoria}</p>
      <h1>{entrenamiento.titulo}</h1>
      <p>Duración: {entrenamiento.duracion} minutos</p>
      <Detalles key={entrenamiento.id} id={entrenamiento.id} />
      <BotonPlan id={entrenamiento.id} />
    </>
  )
}
