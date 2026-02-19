import { useEffect, useRef } from 'react'

function GlowingBurstAnimation({ duration = 2500 }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2

    container.innerHTML = ''

    const rings = [
      { size: 0, color: 'rgba(255, 107, 157, 0.6)', delay: 0 },
      { size: 0, color: 'rgba(196, 113, 237, 0.5)', delay: 50 },
      { size: 0, color: 'rgba(18, 194, 233, 0.4)', delay: 100 },
    ]

    rings.forEach((ring, i) => {
      const ringEl = document.createElement('div')
      ringEl.className = 'glow-ring'
      ringEl.style.left = `${centerX}px`
      ringEl.style.top = `${centerY}px`
      ringEl.style.setProperty('--ring-color', ring.color)
      ringEl.style.setProperty('--ring-delay', `${ring.delay}ms`)
      ringEl.style.animationDuration = `${duration}ms`
      container.appendChild(ringEl)
    })

    const cleanup = setTimeout(() => {
      container.innerHTML = ''
    }, duration)

    return () => {
      clearTimeout(cleanup)
      container.innerHTML = ''
    }
  }, [duration])

  return (
    <div
      ref={containerRef}
      className="glowing-burst-container"
      style={{ pointerEvents: 'none' }}
    />
  )
}

export default GlowingBurstAnimation
