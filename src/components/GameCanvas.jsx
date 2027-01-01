import { useEffect, useRef } from 'react'

// Mounts the Phaser game once. `initial` is only read at creation time.
export default function GameCanvas({ createGame, initial }) {
  const host = useRef(null)
  const first = useRef(initial)

  useEffect(() => {
    const game = createGame(host.current, first.current)
    return () => game.destroy(true)
  }, [createGame])

  return (
    <div
      ref={host}
      className="game-canvas"
      role="application"
      aria-label="Game map. Move with arrow keys or W A S D, press E to interact. All sections are also in the navigation menu."
    />
  )
}
