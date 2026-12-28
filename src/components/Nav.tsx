import { useEffect, useRef, useState } from 'react'
import { content } from '../content'
import { ButtonLink } from './ButtonLink'
import { ThemeToggle } from './ThemeToggle'

const MENU_ID = 'site-menu'
const LINK = 'flex min-h-11 items-center text-muted transition-colors duration-150 hover:text-text'

export function Nav() {
  const { nav, person } = content
  const [isOpen, setIsOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <nav aria-label="Main" className="page flex flex-wrap items-center justify-between md:h-16 md:flex-nowrap">
        <a href="#top" className="flex min-h-14 items-center font-semibold tracking-tight">
          {person.name}
        </a>
        <a href={`mailto:${person.email}`} className="mr-2 ml-auto flex min-h-11 items-center px-3 font-medium text-accent-text md:hidden">
          {nav.email}
        </a>
        <button
          ref={menuButton}
          type="button"
          aria-expanded={isOpen}
          aria-controls={MENU_ID}
          onClick={() => setIsOpen((open) => !open)}
          className="needs-js -mr-3 min-h-11 cursor-pointer px-3 text-muted hover:text-text md:hidden"
        >
          {isOpen ? nav.close : nav.menu}
        </button>
        <div
          id={MENU_ID}
          className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col border-t border-line py-3 md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:border-0 md:py-0`}
        >
          {nav.links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setIsOpen(false)} className={LINK}>
              {label}
            </a>
          ))}
          <div className="flex items-center gap-2 max-md:-ml-3">
            <ThemeToggle />
            <ButtonLink target={person.cv} download>
              {nav.cv}
            </ButtonLink>
          </div>
        </div>
      </nav>
    </header>
  )
}
