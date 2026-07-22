import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/about'

function App() {
  return (
    <div className="min-h-screen bg-olive-50 flex items-center justify-center">
      <Navbar />
      <Hero />
      <About />
    </div>
  )
}

export default App