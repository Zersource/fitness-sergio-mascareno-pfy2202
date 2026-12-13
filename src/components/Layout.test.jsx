// Menú principal y salto al contenido.
import { screen } from '@testing-library/react'
import { renderizarApp } from '../utilidadesPrueba'

it('navega entre las dos secciones desde el menú', async () => {
  const { usuario } = renderizarApp('/')

  await usuario.click(screen.getByRole('link', { name: 'Mi plan (0)' }))
  expect(await screen.findByRole('heading', { name: 'Mi plan' })).toBeInTheDocument()

  await usuario.click(screen.getByRole('link', { name: 'Entrenamientos' }))
  expect(screen.getByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument()
})

it('lleva el foco al contenido', async () => {
  const { usuario } = renderizarApp('/')
  await usuario.click(screen.getByRole('link', { name: 'Saltar al contenido' }))
  expect(screen.getByRole('main')).toHaveFocus()
})
