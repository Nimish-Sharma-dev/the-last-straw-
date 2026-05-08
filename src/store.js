// Central mutable store — written every frame, never causes React re-renders
export const S = {
  scroll: 0,
  smooth: 0,
  act: 1,
  damping: 0.4,
  redButtonClicked: false,
  phoneClicked: false,
  rippleActive: false,
  uvGlow: 0,
  buttonScale: 1,
}

export function getAct(p) {
  if (p < 0.25) return 1
  if (p < 0.50) return 2
  if (p < 0.75) return 3
  return 4
}

// Layered sine noise for handheld jitter
export function jitter(t, intensity = 1) {
  return {
    x: (Math.sin(t * 35) * 0.008 + Math.sin(t * 50) * 0.004) * intensity,
    y: (Math.cos(t * 38) * 0.008 + Math.cos(t * 48) * 0.004) * intensity,
  }
}

// Exponential ease for missile warp speed
export function expEase(t, p = 4) {
  return Math.pow(Math.min(Math.max(t, 0), 1), p)
}
