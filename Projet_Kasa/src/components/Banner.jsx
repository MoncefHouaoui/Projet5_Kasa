function Banner({ image, text, dark = true }) {
  return (
    <section className={`banner ${dark ? 'banner--dark' : ''}`}>
      <img src={image} alt="" className="banner__image" />
      {text ? <h1 className="banner__title">{text}</h1> : null}
    </section>
  )
}

export default Banner
