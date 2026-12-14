// Arranque: activación de MSW, control del Service Worker y recarga única.
import { activarServidorSimulado, esperarControl, ESPERA_CONTROL_MS, hayQueRecargar, iniciar, MARCA } from './arranque'
import { worker } from './mocks/browser'

jest.mock('msw/browser', () => ({ setupWorker: () => ({ start: jest.fn() }) }))

// Service Worker de mentira: permite decidir si controla la página
function crearSw(controller = null) {
  const sw = new EventTarget()
  sw.controller = controller
  return sw
}

const usarSw = (sw) => Object.defineProperty(navigator, 'serviceWorker', { value: sw, configurable: true })

afterEach(() => {
  jest.useRealTimers()
  sessionStorage.clear()
  delete navigator.serviceWorker
})

it('activa MSW avisando los pedidos sin respuesta simulada', async () => {
  await activarServidorSimulado()
  expect(worker.start).toHaveBeenCalledWith(expect.objectContaining({ onUnhandledRequest: 'warn' }))
})

describe('esperarControl', () => {
  it('responde de inmediato si la página ya está controlada', async () => {
    await expect(esperarControl(crearSw({}))).resolves.toBe(true)
  })

  it('espera a que el Service Worker tome el control', async () => {
    const sw = crearSw()
    const espera = esperarControl(sw)
    sw.controller = {}
    sw.dispatchEvent(new Event('controllerchange'))
    await expect(espera).resolves.toBe(true)
  })

  it('se rinde pasado el tiempo de espera', async () => {
    jest.useFakeTimers()
    const espera = esperarControl(crearSw())
    jest.advanceTimersByTime(ESPERA_CONTROL_MS)
    await expect(espera).resolves.toBe(false)
  })
})

describe('hayQueRecargar', () => {
  it('pide recargar una sola vez', () => {
    expect(hayQueRecargar(false)).toBe(true)
    expect(hayQueRecargar(false)).toBe(false)
  })

  it('borra la marca cuando la página queda controlada', () => {
    sessionStorage.setItem(MARCA, '1')
    expect(hayQueRecargar(true)).toBe(false)
    expect(sessionStorage.getItem(MARCA)).toBeNull()
  })

  it('no recarga si no puede usar sessionStorage', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    expect(hayQueRecargar(false)).toBe(false)
  })
})

describe('iniciar', () => {
  const activar = () => Promise.resolve()

  it('dibuja cuando MSW controla la página', async () => {
    usarSw(crearSw({}))
    const dibujar = jest.fn()
    await iniciar(dibujar, { activar })
    expect(dibujar).toHaveBeenCalled()
  })

  it('recarga si la página quedó sin control', async () => {
    jest.useFakeTimers()
    usarSw(crearSw())
    const dibujar = jest.fn()
    const recargar = jest.fn()
    const arranque = iniciar(dibujar, { activar, recargar })
    await jest.advanceTimersByTimeAsync(ESPERA_CONTROL_MS)
    await arranque
    expect(recargar).toHaveBeenCalled()
    expect(dibujar).not.toHaveBeenCalled()
  })

  it('dibuja igual si el navegador no tiene Service Worker', async () => {
    const dibujar = jest.fn()
    await iniciar(dibujar, { activar })
    expect(dibujar).toHaveBeenCalled()
  })

  it('dibuja igual si MSW no logra partir', async () => {
    const aviso = jest.spyOn(console, 'warn').mockImplementation(() => {})
    const dibujar = jest.fn()
    await iniciar(dibujar, { activar: () => Promise.reject(new Error('bloqueado')) })
    expect(dibujar).toHaveBeenCalled()
    expect(aviso).toHaveBeenCalled()
  })
})
