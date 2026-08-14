import { Link } from 'react-router-dom'
import logoFull from '../../assets/icons/logo-full.png'

function Footer() {
  return (
    <footer className="bg-ink-deep text-paper">
      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <img src={logoFull} alt="Care Aid And Peace Foundation" className="h-32 w-auto mb-4" />
          <p className="text-paper/70 text-base leading-relaxed max-w-xs">
            Cultivating resilience, inspiring growth across communities in Nigeria.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-apricot mb-4 text-sm tracking-wide uppercase">
            Explore
          </h3>
          <ul className="space-y-2 text-base text-paper/70">
            <li><Link to="/about" className="hover:text-paper transition-colors">About</Link></li>
            <li><Link to="/get-involved" className="hover:text-paper transition-colors">Get Involved</Link></li>
            <li><Link to="/projects" className="hover:text-paper transition-colors">Projects</Link></li>
            <li><Link to="/gallery" className="hover:text-paper transition-colors">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-apricot mb-4 text-sm tracking-wide uppercase">
            Contact
          </h3>
          <ul className="space-y-2 text-sm text-paper/70">
            <li>Katsina, Nigeria</li>
            <li>info@careaidandpeace.org</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="max-w-6xl mx-auto px-6 py-5 text-sm text-paper/50">
          © {new Date().getFullYear()} Care Aid And Peace Foundation. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
