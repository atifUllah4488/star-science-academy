import Navbar from "../../components/navbar/navbar"
import Footer from "../../components/footer/footer"
import ContactHero from "./ContactHero"
import ContactMain from "./ContactMain"
import ContactSubMain from "./ContactSubMain"
import LocationMap from "../../Map/Map"

const Contact = () => {
  return (
    <main className="bg-slate-950 text-slate-100">
      <Navbar />
      <ContactHero />
      <ContactMain />
      <LocationMap />
      <ContactSubMain />
      <Footer />
    </main>
  )
}

export default Contact