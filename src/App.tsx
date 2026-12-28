import { Nav } from './components/Nav'
import { RevealOnScroll } from './components/RevealOnScroll'
import { content } from './content'
import { Certifications } from './sections/Certifications'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Proof } from './sections/Proof'
import { Skills } from './sections/Skills'
import { Story } from './sections/Story'

export function App() {
  return (
    <>
      <a
        href="#main"
        className="absolute top-0 left-4 z-20 -translate-y-[200%] rounded-ui bg-text px-4 py-3 text-bg focus:translate-y-2"
      >
        {content.nav.skip}
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Proof />
        <Story />
        <Experience />
        <Projects />
        <Certifications />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  )
}
