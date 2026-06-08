import About from '../components/About'
import Activities from '../components/Activities'
import Certifications from '../components/Certifications'
import Contact from '../components/Contact'
import Education from '../components/Education'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Skills from '../components/Skills'

function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Certifications />
      <Activities />
      <Contact />
    </main>
  )
}

export default Home
