import { useEffect } from 'react'
import Scene from './components/Scene'
import Header from './components/Header'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import { initLenis } from './lib/lenis'

function App() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4">
        <Header />
        <div className="mt-8 md:mt-10">
          <Scene />
        </div>
      </div>

      <Projects />
      <About />
      <Contact />

      <footer className="py-12 text-center text-neutral-500">
        © {new Date().getFullYear()} Your Name — All rights reserved.
      </footer>
    </main>
  )
}

export default App
