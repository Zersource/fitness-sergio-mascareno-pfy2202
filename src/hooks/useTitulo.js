import { useEffect } from 'react'

const SITIO = 'Seguimiento de Entrenamientos'

// Cambia el título de la pestaña según la página.
export function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | ${SITIO}` : SITIO
  }, [titulo])
}
