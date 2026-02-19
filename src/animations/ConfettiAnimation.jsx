import { useEffect, useRef } from 'react'

const COLORS = ['#ff6b9d', '#c471ed', '#12c2e9', '#f9d423', '#43e97b', '#fa709a']

function ConfettiAnimation({ duration = 2500 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const particleCount = 80

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 0.5) * 12 - 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 8 + 4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
      })
    }

    let animationId

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.15
        p.rotation += p.rotationSpeed

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rotation * Math.PI) / 180)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
        ctx.restore()
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    const cleanup = setTimeout(() => {
      cancelAnimationFrame(animationId)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }, duration)

    return () => {
      clearTimeout(cleanup)
      cancelAnimationFrame(animationId)
    }
  }, [duration])

  return (
    <canvas
      ref={canvasRef}
      className="animation-canvas confetti-canvas"
      style={{ pointerEvents: 'none' }}
    />
  )
}

export default ConfettiAnimation
