import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Concept from '../components/Concept'
import Gallery from '../components/Gallery'
import About from '../components/About'
import Footer from '../components/Footer'
import ScrollTopButton from '../components/ScrollTopButton'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <Concept />
      <Gallery />
      <About />
      <Footer />

      <ScrollTopButton />
    </div>
  )
}