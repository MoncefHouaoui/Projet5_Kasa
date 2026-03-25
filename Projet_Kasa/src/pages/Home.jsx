import Banner from '../components/Banner'
import CardGrid from '../components/CardGrid'
import logements from '../data/logements.json'
import bannerHome from '../assets/banner-home.jpg'

function Home() {
  return (
    <>
      <Banner image={bannerHome} text="Chez vous, partout et ailleurs" />
      <CardGrid logements={logements} />
    </>
  )
}

export default Home
