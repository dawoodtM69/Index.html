import Lenis from 'lenis'

let singletonLenis: Lenis | null = null

export function initLenis() {
  if (singletonLenis) return singletonLenis

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
  })

  function raf(time: number) {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  singletonLenis = lenis
  return lenis
}

export function getLenis() {
  return singletonLenis
}