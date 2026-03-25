import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="not-found">
      <p className="not-found__code">404</p>
      <p className="not-found__text">Oups! La page que vous demandez n'existe pas.</p>
      <Link to="/" className="not-found__link">
        Retourner sur la page d’accueil
      </Link>
    </section>
  )
}

export default NotFound
