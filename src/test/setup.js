import '@testing-library/jest-dom'

// Mock canvas for jsdom (used by ConfettiAnimation)
const createMockContext = () => ({
  clearRect: () => {},
  save: () => {},
  restore: () => {},
  translate: () => {},
  rotate: () => {},
  fillRect: () => {},
  fillStyle: '',
  getContext: () => createMockContext(),
})

HTMLCanvasElement.prototype.getContext = function () {
  return createMockContext()
}
