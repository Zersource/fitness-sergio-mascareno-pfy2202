// Arranque de la aplicación: activa el backend simulado (MSW) y recién entonces la dibuja.
import { BASE } from './config'

// Marca que evita recargar en bucle.
export const MARCA = 'entrenamientos-recarga-por-service-worker'
export const ESPERA_CONTROL_MS = 1500

export async function activarServidorSimulado() {
  const { worker } = await import('./mocks/browser')
  return worker.start({
    serviceWorker: { url: `${BASE}mockServiceWorker.js` },
    // Avisa en la consola si un pedido no tiene respuesta simulada
    onUnhandledRequest: 'warn',
    quiet: true,
  })
}

// En la primera visita algunos navegadores demoran en poner la página bajo control del Service Worker.
export function esperarControl(sw) {
  if (sw.controller) return Promise.resolve(true)
  return new Promise((resolve) => {
    const terminar = () => {
      clearTimeout(reloj)
      sw.removeEventListener('controllerchange', terminar)
      resolve(Boolean(sw.controller))
    }
    const reloj = setTimeout(terminar, ESPERA_CONTROL_MS)
    sw.addEventListener('controllerchange', terminar)
  })
}

// Una recarga forzada deja la página sin Service Worker: se recarga UNA vez de forma normal.
export function hayQueRecargar(controlado) {
  try {
    if (controlado) {
      sessionStorage.removeItem(MARCA)
      return false
    }
    if (sessionStorage.getItem(MARCA)) return false
    sessionStorage.setItem(MARCA, '1')
    return true
  } catch {
    return false
  }
}

export async function iniciar(dibujar, { activar = activarServidorSimulado, recargar = () => window.location.reload() } = {}) {
  try {
    await activar()
  } catch (error) {
    // Sin servidor simulado la aplicación igual se dibuja y muestra sus mensajes de error
    console.warn('No se pudo iniciar el servidor simulado (MSW):', error)
    return dibujar()
  }
  if (!navigator.serviceWorker) return dibujar()
  const controlado = await esperarControl(navigator.serviceWorker)
  return hayQueRecargar(controlado) ? recargar() : dibujar()
}
