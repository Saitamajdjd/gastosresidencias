import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          Gastos Residenciais
        </NavLink>
        <ul className="navbar-links">
          <li>
            <NavLink
              to="/pessoas"
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              Pessoas
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/transacoes"
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              Transações
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/resumo"
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              Resumo
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}
