import { useEffect, useRef } from 'react'

const STREAM_COLORS = ['#ff6b9d', '#c471ed', '#12c2e9', '#f9d423', '#43e97b']

function getBurstPosition(angle, distance) {
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
  }
}

function PartyPopperAnimation({ duration = 2500 }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.innerHTML = ''

    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
    const streamCount = 12
    const particlesPerStream = 12

    for (let s = 0; s < streamCount; s++) {
      const angle = (s / streamCount) * Math.PI * 2
      const endPos = getBurstPosition(angle, 280)

      const streamEl = document.createElement('div')
      streamEl.className = 'party-stream'
      streamEl.style.left = `${centerX}px`
      streamEl.style.top = `${centerY}px`
      streamEl.style.setProperty('--end-x', `${endPos.x}px`)
      streamEl.style.setProperty('--end-y', `${endPos.y}px`)
      streamEl.style.setProperty('--parent-end-x', `${endPos.x}px`)
      streamEl.style.setProperty('--parent-end-y', `${endPos.y}px`)
      streamEl.style.setProperty('--delay', `${s * 0.02}s`)
      streamEl.style.animationDuration = `${duration}ms`

      for (let i = 0; i < particlesPerStream; i++) {
        const dot = document.createElement('div')
        dot.className = 'party-dot'
        dot.style.setProperty(
          '--color',
          STREAM_COLORS[(s + i) % STREAM_COLORS.length]
        )
        dot.style.setProperty('--i', i)
        dot.style.animationDuration = `${duration}ms`
        dot.style.animationDelay = `${s * 0.02 + i * 0.03}s`
        streamEl.appendChild(dot)
      }

      container.appendChild(streamEl)
    }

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
      className="party-popper-container"
      style={{ pointerEvents: 'none' }}
    />
  )
}

export default PartyPopperAnimation
