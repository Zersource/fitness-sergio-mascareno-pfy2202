import { HashRouter } from 'react-router'
import { ApolloProvider } from '@apollo/client'
import { clienteApollo } from './api/graphql'
import { EntrenamientosProvider } from './context/EntrenamientosContext'
import { PlanProvider } from './context/PlanContext'
import AppRoutes from './routes/AppRoutes'

// HashRouter: las direcciones quedan como /#/mi-plan y funcionan al recargar la página
export default function App() {
  return (
    <ApolloProvider client={clienteApollo}>
      <EntrenamientosProvider>
        <PlanProvider>
          <HashRouter>
            <AppRoutes />
          </HashRouter>
        </PlanProvider>
      </EntrenamientosProvider>
    </ApolloProvider>
  )
}
