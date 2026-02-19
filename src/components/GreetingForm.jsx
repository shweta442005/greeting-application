import React from 'react'
import './GreetingForm.css'

function GreetingForm({ name, onNameChange, onGreet }) {
  return (
    <div className="greeting-form">
      <label htmlFor="name-input" className="form-label">
        Enter Your Name
      </label>
      <input
        id="name-input"
        type="text"
        className="form-input"
        placeholder="Type your name here"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onGreet()}
        aria-label="Name input"
      />
      <button
        type="button"
        className="greet-button"
        onClick={onGreet}
        aria-label="Greet"
      >
        Greet
      </button>
    </div>
  )
}

export default GreetingForm
