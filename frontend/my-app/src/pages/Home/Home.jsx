import Navbar from "../../components/navbar/navbar"
import Hero from "./Hero"
import WhyChooseUs from "./main"
import Faculty from "./Faculty"
import Courses from "./department"
// import CTA from "./CTA"
import Footer from "../../components/footer/footer"

const Home = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <Faculty />
      <Courses />
      {/* <CTA /> */}
      <Footer />
    </main>
  )
}

export default Home