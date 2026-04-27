import { business } from '../data/BusinessData'

export default function Navbar() {
  return (
    <nav>
      <a href="/barker-renovations-react/" className="nav-logo">
        Barker <span>Renovations</span>
      </a>
      <a href={`tel:${business.phone}`} className="nav-cta">{business.phoneDisplay}</a>
    </nav>
  )
}
