import { Nav } from './components/Nav'
import { RevealOnScroll } from './components/RevealOnScroll'
import { content } from './content'
import { Background } from './sections/Background'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Work } from './sections/Work'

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
        <Work />
        <Projects />
        <Background />
        <Contact />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  )
}
