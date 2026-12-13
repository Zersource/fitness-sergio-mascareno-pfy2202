// Guarda el plan en el navegador para poder seguirlo después de recargar la página.
export const CLAVE_PLAN = 'plan-de-entrenamiento'

const esRegistro = (r) => typeof r?.id === 'string' && typeof r.completado === 'boolean'

// Si no hay nada guardado, o está dañado, el plan parte vacío.
export function leerPlan() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_PLAN))
    return Array.isArray(datos) ? datos.filter(esRegistro) : []
  } catch {
    return []
  }
}

export function guardarPlan(plan) {
  try {
    localStorage.setItem(CLAVE_PLAN, JSON.stringify(plan))
  } catch {
    // Sin almacenamiento disponible, el plan dura mientras la página esté abierta.
  }
}
