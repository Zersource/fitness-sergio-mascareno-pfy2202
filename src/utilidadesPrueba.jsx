// Ayudas compartidas por las pruebas.
import { ApolloProvider } from '@apollo/client'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { clienteApollo } from './api/graphql'
import { EntrenamientosProvider } from './context/EntrenamientosContext'
import { PlanProvider } from './context/PlanContext'
import AppRoutes from './routes/AppRoutes'
import { OPCIONES_ROUTER } from './routes/opcionesRouter'
import { servidor } from './mocks/server'

// Dibuja la aplicación completa partiendo en la dirección indicada.
export function renderizarApp(direccion = '/') {
  const usuario = userEvent.setup()
  const vista = render(
    <ApolloProvider client={clienteApollo}>
      <EntrenamientosProvider>
        <PlanProvider>
          <MemoryRouter initialEntries={[direccion]} future={OPCIONES_ROUTER}>
            <AppRoutes />
          </MemoryRouter>
        </PlanProvider>
      </EntrenamientosProvider>
    </ApolloProvider>,
  )
  return { usuario, ...vista }
}

// Dibuja un componente que usa enlaces y el plan.
export function renderizarConPlan(elemento) {
  const usuario = userEvent.setup()
  const vista = render(
    <PlanProvider>
      <MemoryRouter future={OPCIONES_ROUTER}>{elemento}</MemoryRouter>
    </PlanProvider>,
  )
  return { usuario, ...vista }
}

// Anota lo que se le pide al servidor simulado (para contar llamadas).
export function registrarPedidos() {
  const pedidos = []
  servidor.events.on('request:start', ({ request }) => pedidos.push(`${request.method} ${new URL(request.url).pathname}`))
  return pedidos
}
