import { Link } from 'react-router-dom'
import { usePlan } from '../context/PlanContext'

// Registra el entrenamiento en el plan; si ya está, lo indica.
export default function BotonPlan({ id }) {
  const { plan, registrar } = usePlan()

  if (plan.some((r) => r.id === id)) {
    return (
      <p className="aviso" role="status">
        Este entrenamiento está en tu plan. <Link to="/mi-plan">Ver mi plan</Link>
      </p>
    )
  }

  return (
    <button type="button" className="boton" onClick={() => registrar(id)}>
      Registrar en mi plan
    </button>
  )
}
