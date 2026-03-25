function RatingStars({ rating }) {
  const currentRating = Number(rating)

  return (
    <div className="rating" aria-label={`Note de ${currentRating} sur 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className={index < currentRating ? 'rating__star rating__star--active' : 'rating__star'}>
          ★
        </span>
      ))}
    </div>
  )
}

export default RatingStars
