import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Concept from '../components/Concept'
import Gallery from '../components/Gallery'
import About from '../components/About'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <Concept />
       <Gallery />
        <About />
    </div>
  )
}
