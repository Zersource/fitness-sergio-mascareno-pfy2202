// Recorrido completo con la aplicación real (rutas, REST, GraphQL y plan).
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

it('lista, muestra el detalle, registra en el plan y lo marca como completado', async () => {
  window.location.hash = ''
  const usuario = userEvent.setup()
  render(<App />)

  await usuario.click(await screen.findByRole('link', { name: 'Ver detalle de Movilidad general' }))
  expect(await screen.findByText('70 kcal')).toBeInTheDocument()

  await usuario.click(screen.getByRole('button', { name: 'Registrar en mi plan' }))
  await usuario.click(screen.getByRole('link', { name: 'Mi plan (1)' }))
  await usuario.click(screen.getByRole('checkbox', { name: 'Completado: Movilidad general' }))

  expect(screen.getByText('Completados: 1 de 1')).toBeInTheDocument()
})
