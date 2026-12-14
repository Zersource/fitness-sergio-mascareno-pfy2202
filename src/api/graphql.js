import { ApolloClient, InMemoryCache, HttpLink, gql } from '@apollo/client'
import { BASE, TIEMPO_MAXIMO_MS } from '../config.js'
import { TEXTO_DETALLE_ENTRENAMIENTO } from './consultas.js'
import { ErrorApi } from './errores.js'

// Apollo no corta la espera por sí solo: este fetch la corta, igual que en la API REST.
// El cuerpo se lee dentro del plazo, así una respuesta que queda a medias también se cancela.
export async function fetchConTiempoMaximo(url, opciones = {}) {
  const control = new AbortController()
  const alAbortar = () => control.abort()
  opciones.signal?.addEventListener('abort', alAbortar)
  const reloj = setTimeout(() => {
    control.abort(new ErrorApi('El servidor tardó demasiado en responder.', { tipo: 'tiempo' }))
  }, TIEMPO_MAXIMO_MS)

  try {
    const respuesta = await fetch(url, { ...opciones, signal: control.signal })
    const cuerpo = await respuesta.text()
    return new Response(cuerpo, { status: respuesta.status, headers: respuesta.headers })
  } finally {
    clearTimeout(reloj)
    opciones.signal?.removeEventListener('abort', alAbortar)
  }
}

// Cliente Apollo apuntando a la API GraphQL simulada
export const clienteApollo = new ApolloClient({
  link: new HttpLink({ uri: `${BASE}graphql`, fetch: fetchConTiempoMaximo }),
  cache: new InMemoryCache(),
})

export const DETALLE_ENTRENAMIENTO = gql(TEXTO_DETALLE_ENTRENAMIENTO)
