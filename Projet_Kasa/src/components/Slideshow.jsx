import { useState } from 'react'

function Slideshow({ pictures, title }) {
  const [index, setIndex] = useState(0)
  const total = pictures.length
  const hasControls = total > 1

  const previous = () => setIndex((current) => (current === 0 ? total - 1 : current - 1))
  const next = () => setIndex((current) => (current === total - 1 ? 0 : current + 1))

  return (
    <section className="slideshow">
      <img src={pictures[index]} alt={`${title} ${index + 1}`} className="slideshow__image" />

      {hasControls ? (
        <>
          <button type="button" className="slideshow__arrow slideshow__arrow--left" onClick={previous} aria-label="Image précédente">
            ‹
          </button>
          <button type="button" className="slideshow__arrow slideshow__arrow--right" onClick={next} aria-label="Image suivante">
            ›
          </button>
          <p className="slideshow__counter">{index + 1}/{total}</p>
        </>
      ) : null}
    </section>
  )
}

export default Slideshow
