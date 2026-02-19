import { useState, useCallback } from 'react'
import GreetingForm from './components/GreetingForm'
import GreetingDisplay from './components/GreetingDisplay'
import AnimationManager from './components/AnimationManager'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState(null)
  const [triggerAnimation, setTriggerAnimation] = useState(null)

  const handleGreet = useCallback(() => {
    const displayName = name.trim() || 'there'
    setGreeting(`Hello ${displayName}`)
    const types = ['confetti', 'partyPopper', 'glowingBurst']
    const randomType = types[Math.floor(Math.random() * types.length)]
    setTriggerAnimation({ id: Date.now(), type: randomType })
  }, [name])

  return (
    <div className="app">
      <div className="greeting-card">
        <GreetingForm
          name={name}
          onNameChange={setName}
          onGreet={handleGreet}
        />
        {greeting && <GreetingDisplay message={greeting} />}
      </div>
      {triggerAnimation && (
        <AnimationManager
          key={triggerAnimation.id}
          type={triggerAnimation.type}
          onComplete={() => setTriggerAnimation(null)}
        />
      )}
    </div>
  )
}

export default App
