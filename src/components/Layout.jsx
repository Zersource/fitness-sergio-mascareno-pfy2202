import { NavLink, Outlet } from 'react-router-dom'
import { usePlan } from '../context/PlanContext'

export default function Layout() {
  const { plan } = usePlan()

  return (
    <div className="sitio">
      <a className="saltar" href="#contenido" onClick={(e) => saltarAlContenido(e)}>
        Saltar al contenido
      </a>
      <header className="encabezado">
        <div className="contenedor encabezado-interior">
          <span className="marca">Seguimiento de Entrenamientos</span>
          <nav aria-label="Menú principal">
            <ul className="menu">
              <li>
                <NavLink to="/" end>
                  Entrenamientos
                </NavLink>
              </li>
              <li>
                <NavLink to="/mi-plan">Mi plan ({plan.length})</NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="contenido" className="contenedor principal" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="pie">
        <div className="contenedor">
          <p>Desarrollo Frontend II (PFY2202) · Los datos son simulados.</p>
        </div>
      </footer>
    </div>
  )
}

// Con HashRouter la dirección "#contenido" se tomaría como una página: se mueve el foco sin cambiarla.
function saltarAlContenido(evento) {
  evento.preventDefault()
  document.getElementById('contenido').focus()
}
