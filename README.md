# Greeting Web Application

A modern greeting app with three background animations (confetti, party popper, glowing burst) that randomly trigger on each "Greet" click.

## Project Structure

```
B/
├── index.html              # Entry HTML
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite + Vitest config
├── public/
│   └── vite.svg
├── src/
│   ├── main.jsx            # React entry
│   ├── App.jsx             # Main app with greeting logic
│   ├── App.css
│   ├── index.css           # Global styles
│   ├── components/
│   │   ├── GreetingForm.jsx    # Label, input, button
│   │   ├── GreetingForm.css
│   │   ├── GreetingDisplay.jsx # Dynamic greeting text
│   │   └── AnimationManager.jsx # Picks one random animation
│   ├── animations/
│   │   ├── ConfettiAnimation.jsx   # Confetti particles
│   │   ├── PartyPopperAnimation.jsx # Burst effect
│   │   ├── GlowingBurstAnimation.jsx # Radial glow
│   │   └── animations.css
│   └── test/
│       └── setup.js        # Test setup (canvas mock)
└── src/App.test.jsx        # Test suite
```

## Commands

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```
Serves the built app, typically at http://localhost:4173.

### Run tests
```bash
npm run test
```

### Run tests in watch mode
```bash
npm run test:watch
```

## Features

- **Label**: "Enter Your Name" displayed on load
- **Input**: Text field with placeholder "Type your name here"
- **Button**: "Greet" triggers greeting and a random animation
- **Greeting**: "Hello" + entered name (or "there" if empty) shown below the button
- **Animations**: One of confetti, party popper, or glowing burst per click
- **Cleanup**: Animations run for ~2.5s, then clear; no overlap between runs
