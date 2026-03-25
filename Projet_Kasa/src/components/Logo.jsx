import { Link } from 'react-router-dom'
import logo from '../assets/logo-kasa.png'

function Logo({ footer = false }) {
  const className = footer ? 'site-logo site-logo--footer' : 'site-logo'

  return (
    <Link to="/" className={className} aria-label="Kasa - accueil">
      <img src={logo} alt="Kasa" className="site-logo__image" />
    </Link>
  )
}

export default Logo
