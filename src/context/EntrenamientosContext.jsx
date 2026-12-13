import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { listarEntrenamientos } from '../api/entrenamientosApi'

const EntrenamientosContext = createContext(null)

// Pide los entrenamientos a la API REST una sola vez y los comparte con todas las páginas.
export function EntrenamientosProvider({ children }) {
  const [entrenamientos, setEntrenamientos] = useState([])
  const [estado, setEstado] = useState('cargando') // Valores: 'cargando', 'listo' o 'error'
  const [error, setError] = useState(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const control = new AbortController()
    setEstado('cargando')
    setError(null)
    listarEntrenamientos({ signal: control.signal })
      .then((lista) => {
        setEntrenamientos(lista)
        setEstado('listo')
      })
      .catch((falla) => {
        if (control.signal.aborted) return
        setError(falla)
        setEstado('error')
      })
    return () => control.abort()
  }, [intento])

  const reintentar = useCallback(() => setIntento((n) => n + 1), [])
  const valor = useMemo(() => ({ entrenamientos, estado, error, reintentar }), [entrenamientos, estado, error, reintentar])

  return <EntrenamientosContext.Provider value={valor}>{children}</EntrenamientosContext.Provider>
}

export function useEntrenamientos() {
  const valor = useContext(EntrenamientosContext)
  if (!valor) throw new Error('useEntrenamientos debe usarse dentro de EntrenamientosProvider')
  return valor
}
