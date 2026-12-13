// Registro de un entrenamiento en el plan.
import { screen } from '@testing-library/react'
import BotonPlan from './BotonPlan'
import { renderizarConPlan } from '../utilidadesPrueba'

it('registra y reemplaza el botón por un aviso', async () => {
  const { usuario } = renderizarConPlan(<BotonPlan id="estiramientos" />)
  await usuario.click(screen.getByRole('button', { name: 'Registrar en mi plan' }))

  expect(screen.getByRole('status')).toHaveTextContent('Este entrenamiento está en tu plan.')
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
})
