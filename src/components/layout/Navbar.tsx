import { NavLink, Link } from 'react-router-dom'
import markIcon from '../../assets/icons/mark.png'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Get Involved', to: '/get-involved' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-ink/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={markIcon} alt="Care Aid And Peace Foundation" className="h-14 w-auto" />
          <span className="font-bold text-teal text-xl leading-tight">
            Care Aid<span className="text-rust"> &amp; Peace</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-base font-medium transition-colors ${
                  isActive ? 'text-rust' : 'text-ink/70 hover:text-teal'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/donate"
          className="hidden md:inline-block bg-rust text-paper text-sm font-semibold px-5 py-2.5 rounded-sm hover:bg-teal-deep transition-colors"
        >
          Donate
        </Link>
      </div>
    </header>
  )
}

export default Navbar
