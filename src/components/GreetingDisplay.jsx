import React from 'react'

function GreetingDisplay({ message }) {
  return (
    <p className="greeting-display" role="status" aria-live="polite">
      {message}
    </p>
  )
}

export default GreetingDisplay
