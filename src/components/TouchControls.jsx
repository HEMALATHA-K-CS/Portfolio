import { useRef, useState } from 'react'
import { input } from '../game/input'

const RADIUS = 44

export default function TouchControls({ canInteract, onInteract }) {
  const [knob, setKnob] = useState({ x: 0, y: 0 })
  const pointer = useRef(null)

  const move = (e) => {
    if (pointer.current !== e.pointerId) return
    const r = e.currentTarget.getBoundingClientRect()
    let x = e.clientX - (r.left + r.width / 2)
    let y = e.clientY - (r.top + r.height / 2)
    const d = Math.hypot(x, y)
    if (d > RADIUS) {
      x *= RADIUS / d
      y *= RADIUS / d
    }
    setKnob({ x, y })
    input.stick.x = x / RADIUS
    input.stick.y = y / RADIUS
  }
  const end = (e) => {
    if (pointer.current !== e.pointerId) return
    pointer.current = null
    input.stick.x = 0
    input.stick.y = 0
    setKnob({ x: 0, y: 0 })
  }

  return (
    <div className="touch">
      <div
        className="stick"
        aria-label="Movement joystick"
        onPointerDown={(e) => {
          pointer.current = e.pointerId
          e.currentTarget.setPointerCapture(e.pointerId)
          move(e)
        }}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onLostPointerCapture={end}
      >
        <span style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} />
      </div>
      <button className="act" disabled={!canInteract} onClick={onInteract} aria-label="Interact">
        E
      </button>
    </div>
  )
}
