import { HashRouter } from 'react-router-dom'
import { ApolloProvider } from '@apollo/client'
import { clienteApollo } from './api/graphql'
import { EntrenamientosProvider } from './context/EntrenamientosContext'
import { PlanProvider } from './context/PlanContext'
import AppRoutes from './routes/AppRoutes'
import { OPCIONES_ROUTER } from './routes/opcionesRouter'

// HashRouter: las direcciones quedan como /#/mi-plan y funcionan al recargar la página
export default function App() {
  return (
    <ApolloProvider client={clienteApollo}>
      <EntrenamientosProvider>
        <PlanProvider>
          <HashRouter future={OPCIONES_ROUTER}>
            <AppRoutes />
          </HashRouter>
        </PlanProvider>
      </EntrenamientosProvider>
    </ApolloProvider>
  )
}
