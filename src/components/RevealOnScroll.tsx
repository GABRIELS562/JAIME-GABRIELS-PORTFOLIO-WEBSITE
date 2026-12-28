import { useEffect } from 'react'
import './reveal.css'

const VISIBLE_RATIO = 0.15

/** Reveals every `data-reveal` element once, the first time it scrolls into view. */
export function RevealOnScroll() {
  useEffect(() => {
    const belowFold = [...document.querySelectorAll<HTMLElement | SVGElement>('[data-reveal]')].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    )
    const show = (element: Element) => {
      element.setAttribute('data-reveal', 'shown')
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          show(target)
          observer.unobserve(target)
        }
      },
      { threshold: VISIBLE_RATIO },
    )
    for (const element of belowFold) {
      element.setAttribute('data-reveal', 'pending')
      observer.observe(element)
    }
    return () => {
      observer.disconnect()
      belowFold.forEach(show)
    }
  }, [])
  return null
}
