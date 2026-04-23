import { useEffect, useRef } from 'react'

export function useScrollAnimation(threshold = 0.15) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold }
    )

    // Observe the element and all children with animation classes
    const targets = [el, ...el.querySelectorAll('.opacity-0-init, .slide-left-init, .scale-init')]
    targets.forEach((t, i) => {
      t.style.transitionDelay = `${i * 80}ms`
      observer.observe(t)
    })

    return () => observer.disconnect()
  }, [threshold])

  return ref
}
