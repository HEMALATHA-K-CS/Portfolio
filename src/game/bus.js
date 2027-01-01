// Tiny event bridge so React and Phaser never import each other's internals.
const listeners = {}
export const bus = {
  on(event, fn) {
    ;(listeners[event] ||= new Set()).add(fn)
    return () => listeners[event].delete(fn)
  },
  emit(event, data) {
    listeners[event]?.forEach((fn) => fn(data))
  }
}
