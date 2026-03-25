import Card from './Card'

function CardGrid({ logements }) {
  return (
    <section className="card-grid">
      {logements.map((logement) => (
        <Card key={logement.id} logement={logement} />
      ))}
    </section>
  )
}

export default CardGrid
