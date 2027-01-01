import Phaser from 'phaser'
import WorldScene from './scenes/WorldScene'

export function createGame(parent, initial) {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    backgroundColor: '#e6eefb',
    scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
    physics: { default: 'arcade', arcade: { debug: false } },
    input: { keyboard: false }, // handled in React so form fields keep working
    audio: { noAudio: true },
    banner: false,
    // keep real-time movement speed on slower phones right after start, resume or refocus
    fps: { panicMax: 0 },
    scene: new WorldScene(initial)
  })
}
