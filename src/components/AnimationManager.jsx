import { useEffect } from 'react'
import ConfettiAnimation from '../animations/ConfettiAnimation'
import PartyPopperAnimation from '../animations/PartyPopperAnimation'
import GlowingBurstAnimation from '../animations/GlowingBurstAnimation'

function AnimationManager({ type, onComplete }) {
  const duration = 2500

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.()
    }, duration)
    return () => clearTimeout(timer)
  }, [onComplete, duration])

  const renderAnimation = () => {
    switch (type) {
      case 'confetti':
        return <ConfettiAnimation duration={duration} />
      case 'partyPopper':
        return <PartyPopperAnimation duration={duration} />
      case 'glowingBurst':
        return <GlowingBurstAnimation duration={duration} />
      default:
        return <ConfettiAnimation duration={duration} />
    }
  }

  return (
    <div className="animation-layer" aria-hidden="true">
      {renderAnimation()}
    </div>
  )
}

export default AnimationManager
