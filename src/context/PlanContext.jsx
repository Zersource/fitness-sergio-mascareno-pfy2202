import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { guardarPlan, leerPlan } from '../utils/almacenPlan'

const PlanContext = createContext(null)

// Plan de ejercicio de la persona: qué entrenamientos registró y cuáles ya completó.
export function PlanProvider({ children }) {
  const [plan, setPlan] = useState(leerPlan)

  useEffect(() => guardarPlan(plan), [plan])

  const registrar = useCallback((id) => {
    setPlan((actual) => (actual.some((r) => r.id === id) ? actual : [...actual, { id, completado: false }]))
  }, [])

  const alternarCompletado = useCallback((id) => {
    setPlan((actual) => actual.map((r) => (r.id === id ? { ...r, completado: !r.completado } : r)))
  }, [])

  const quitar = useCallback((id) => setPlan((actual) => actual.filter((r) => r.id !== id)), [])

  const valor = useMemo(() => ({ plan, registrar, alternarCompletado, quitar }), [plan, registrar, alternarCompletado, quitar])

  return <PlanContext.Provider value={valor}>{children}</PlanContext.Provider>
}

export function usePlan() {
  const valor = useContext(PlanContext)
  if (!valor) throw new Error('usePlan debe usarse dentro de PlanProvider')
  return valor
}
