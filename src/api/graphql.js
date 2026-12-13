import { ApolloClient, InMemoryCache, HttpLink, gql } from '@apollo/client'
import { BASE } from '../config.js'
import { TEXTO_DETALLE_ENTRENAMIENTO } from './consultas.js'

// Cliente Apollo apuntando a la API GraphQL simulada
export const clienteApollo = new ApolloClient({
  link: new HttpLink({ uri: `${BASE}graphql` }),
  cache: new InMemoryCache(),
})

export const DETALLE_ENTRENAMIENTO = gql(TEXTO_DETALLE_ENTRENAMIENTO)
