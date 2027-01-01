import { useEffect, useRef } from 'react'
import { input, KEY_DIRS, resetInput } from '../game/input'

// active: the character may move. onInteract / onPause are called for E and Esc / P.
export function useKeyboard({ active, onInteract, onPause }) {
  const handlers = useRef({})
  handlers.current = { onInteract, onPause }

  useEffect(() => {
    if (!active) return
    const down = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, dialog')) return
      if (KEY_DIRS[e.code]) {
        e.preventDefault()
        input.keys.add(e.code)
      } else if (e.code === 'KeyE' && !e.repeat) {
        e.preventDefault()
        handlers.current.onInteract()
      } else if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) {
        e.preventDefault()
        handlers.current.onPause()
      }
    }
    const up = (e) => input.keys.delete(e.code)
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', resetInput)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', resetInput)
      resetInput()
    }
  }, [active])
}
