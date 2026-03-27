import { Navigate, useParams } from 'react-router-dom'
import logements from '../data/logements.json'
import Slideshow from '../components/Slideshow'
import Collapse from '../components/Collapse'
import RatingStars from '../components/RatingStars'

function Accommodation() {
  const { num } = useParams()
  const logement = logements.find((item) => item.id === num)

  if (!logement) {
    return <Navigate to="/404" replace />
  }

  const [firstName, lastName = ''] = logement.host.name.split(' ')

  return (
    <article className="accommodation">
      <Slideshow pictures={logement.pictures} title={logement.title} />

      <div className="accommodation__top">
        <div className="accommodation__info">
          <h1 className="accommodation__title">{logement.title}</h1>
          <p className="accommodation__location">{logement.location}</p>

          <div className="tags">
            {logement.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="accommodation__host-panel">
          <div className="host">
            <p className="host__name">
              <span>{firstName}</span>
              <span>{lastName}</span>
            </p>
            <img src={logement.host.picture} alt={logement.host.name} className="host__picture" />
          </div>

          <RatingStars rating={logement.rating} />
        </div>
      </div>

      <div className="accommodation__details">
        <Collapse title="Description">
          <p>{logement.description}</p>
        </Collapse>

        <Collapse title="Équipements">
          <ul className="equipment-list">
            {logement.equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>
        </Collapse>
      </div>
    </article>
  )
}

export default Accommodation
