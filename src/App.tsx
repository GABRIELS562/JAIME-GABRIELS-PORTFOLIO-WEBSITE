import { Nav } from './components/Nav'
import { RevealOnScroll } from './components/RevealOnScroll'
import { content } from './content'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Lessons } from './sections/Lessons'
import { Qualifications } from './sections/Qualifications'
import { Story } from './sections/Story'
import { Tools } from './sections/Tools'

export function App() {
  return (
    <>
      <a
        href="#main"
        className="absolute top-0 left-4 z-20 -translate-y-[200%] bg-text px-4 py-3 text-bg focus:translate-y-2"
      >
        {content.nav.skip}
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Story />
        <Tools />
        <Lessons />
        <Qualifications />
        <Contact />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  )
}
