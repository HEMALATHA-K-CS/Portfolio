// Shared movement state. Keyboard and touch write to it, the Phaser scene reads it.
export const input = { keys: new Set(), stick: { x: 0, y: 0 } }

export const KEY_DIRS = {
  ArrowUp: [0, -1], KeyW: [0, -1],
  ArrowDown: [0, 1], KeyS: [0, 1],
  ArrowLeft: [-1, 0], KeyA: [-1, 0],
  ArrowRight: [1, 0], KeyD: [1, 0]
}

export function readDirection() {
  let { x, y } = input.stick
  input.keys.forEach((code) => {
    x += KEY_DIRS[code][0]
    y += KEY_DIRS[code][1]
  })
  const length = Math.hypot(x, y)
  return length > 1 ? { x: x / length, y: y / length } : { x, y }
}

export function resetInput() {
  input.keys.clear()
  input.stick.x = 0
  input.stick.y = 0
}
