import { Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import DetalleEntrenamiento from '../pages/DetalleEntrenamiento'
import Entrenamientos from '../pages/Entrenamientos'
import MiPlan from '../pages/MiPlan'
import NoEncontrada from '../pages/NoEncontrada'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Entrenamientos />} />
        <Route path="entrenamientos/:entrenamientoId" element={<DetalleEntrenamiento />} />
        <Route path="mi-plan" element={<MiPlan />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
