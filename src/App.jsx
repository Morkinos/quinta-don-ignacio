import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Gallery from './components/sections/Gallery'
import Spaces from './components/sections/Spaces'
import Nearby from './components/sections/Nearby'
import Location from './components/sections/LocationMap'
import Testimonials from './components/sections/Testimonials'
import Faq from './components/sections/Faq'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'

function App() {
  return (
    <div >
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Spaces />
      <Nearby />
      <Location />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </div>
  )
}

export default App