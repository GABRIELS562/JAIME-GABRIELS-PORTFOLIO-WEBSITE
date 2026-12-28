import { useEffect, useRef } from 'react'

const COUNT_MS = 600
const VISIBLE_RATIO = 0.6

const easeOut = (progress: number): number => 1 - (1 - progress) ** 4

/**
 * Counts to `value` once, when it scrolls into view. The markup always holds
 * the final number, so it is right without JavaScript, for screen readers and
 * under reduced motion. A number already on screen at load is left alone.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const isStatic = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isOnScreen = element.getBoundingClientRect().top < window.innerHeight
    if (isStatic || isOnScreen) return

    let frame = 0
    const show = (shown: number) => {
      element.textContent = String(shown)
    }
    const count = (startedAt: number) => (now: number) => {
      const progress = Math.min(Math.max(now - startedAt, 0) / COUNT_MS, 1)
      show(Math.round(value * easeOut(progress)))
      if (progress < 1) frame = requestAnimationFrame(count(startedAt))
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        frame = requestAnimationFrame(count(performance.now()))
      },
      { threshold: VISIBLE_RATIO },
    )
    const finish = () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      show(value)
    }
    show(0)
    observer.observe(element)
    // Printing before scrolling here must not print a zero.
    window.addEventListener('beforeprint', finish)

    return () => {
      window.removeEventListener('beforeprint', finish)
      finish()
    }
  }, [value])

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </>
  )
}
