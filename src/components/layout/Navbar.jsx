import { NavLink } from 'react-router-dom'

const getLinkClassName = ({ isActive }) =>
  [
    'text-sm font-medium transition-colors',
    isActive ? 'text-orange-400' : 'text-neutral-300 hover:text-white',
  ].join(' ')

function Navbar() {
  return (
    <header className="border-b border-neutral-800 bg-neutral-950">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <p className="text-lg font-semibold text-white">Library Frontend</p>

        <div className="flex items-center gap-6">
          <NavLink to="/" end className={getLinkClassName}>
            Home
          </NavLink>
          <NavLink to="/books" className={getLinkClassName}>
            Books
          </NavLink>
          <NavLink to="/about" className={getLinkClassName}>
            About
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
