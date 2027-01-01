import { useCallback, useEffect, useState } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Play, RotateCcw, Home } from 'lucide-react'
import { bus } from './game/bus'
import { buildings } from './game/world'
import { levels } from './data/levels'
import { useProgress } from './hooks/useProgress'
import { useKeyboard } from './hooks/useKeyboard'
import LoadingScreen from './components/LoadingScreen'
import TitleScreen from './components/TitleScreen'
import NavBar from './components/NavBar'
import Hud from './components/Hud'
import TouchControls from './components/TouchControls'
import GameCanvas from './components/GameCanvas'
import Modal from './components/Modal'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'

const headings = {
  about: 'About Me',
  skills: 'Skill Zone',
  projects: 'Project World',
  experience: 'Experience Zone',
  achievements: 'Achievement Zone',
  contact: "LET'S BUILD SOMETHING AMAZING TOGETHER!"
}

export default function App() {
  const { progress, explored, started, visit, collect, savePosition, reset } = useProgress()
  const [screen, setScreen] = useState('loading') // loading | title | game
  const [engine, setEngine] = useState(null) // { createGame }
  const [engineError, setEngineError] = useState(false)
  const [gameReady, setGameReady] = useState(false)
  const [panel, setPanel] = useState(null) // { level, project }
  const [paused, setPaused] = useState(false)
  const [help, setHelp] = useState(false)
  const [confirmRestart, setConfirmRestart] = useState(false)
  const [nearby, setNearby] = useState(null)

  // Load fonts and the game engine chunk before showing the title screen.
  useEffect(() => {
    const fonts = Promise.all([
      document.fonts.load('700 16px "Space Grotesk Variable"'),
      document.fonts.load('400 16px "Inter Variable"')
    ])
    const game = import('./game/createGame')
      .then((m) => setEngine({ createGame: m.createGame }))
      .catch(() => setEngineError(true))
    Promise.allSettled([fonts, game]).then(() => setScreen('title'))
  }, [])

  useEffect(() => {
    const off = [
      bus.on('game:ready', () => setGameReady(true)),
      bus.on('game:nearby', setNearby),
      bus.on('game:collect', collect),
      bus.on('game:position', savePosition)
    ]
    return () => off.forEach((fn) => fn())
  }, [collect, savePosition])

  const inGame = screen === 'game'
  const blocked = Boolean(panel) || paused || help || confirmRestart

  useEffect(() => {
    if (gameReady) bus.emit(blocked ? 'ui:pause' : 'ui:resume')
  }, [blocked, gameReady])

  useEffect(() => {
    if (gameReady) bus.emit('ui:visited', progress.visited)
  }, [progress.visited, gameReady])

  const open = useCallback(
    (level, project) => {
      setPaused(false)
      setPanel({ level, project })
      visit(level)
      if (project) visit(project)
    },
    [visit]
  )

  const near = buildings.find((b) => b.id === nearby)
  const interact = () => near && !blocked && open(near.level, near.project)

  useKeyboard({ active: inGame && !blocked, onInteract: interact, onPause: () => setPaused(true) })

  const start = () => {
    setScreen('game')
    if (!started) setHelp(true)
  }
  const home = () => {
    setPaused(false)
    setPanel(null)
    setScreen('title')
    setGameReady(false)
    setNearby(null)
  }
  const restart = () => {
    reset()
    setConfirmRestart(false)
    setPaused(false)
    setNearby(null)
    if (inGame) bus.emit('ui:restart')
    else {
      setScreen('game')
      setHelp(true)
    }
  }

  if (screen === 'loading') return <LoadingScreen />

  const index = panel ? levels.findIndex((l) => l.id === panel.level) : -1
  const step = (d) => open(levels[index + d].id)

  return (
    <MotionConfig reducedMotion="user">
      <NavBar visited={progress.visited} onOpen={(id) => open(id)} onHome={home} onPause={inGame ? () => setPaused(true) : null} />

      {!inGame && <TitleScreen started={started} onStart={start} onNewGame={() => setConfirmRestart(true)} />}

      {inGame && (
        <main className="game">
          {engine ? (
            <GameCanvas createGame={engine.createGame} initial={progress} />
          ) : (
            <div className="fallback">
              <p>{engineError ? 'The game could not load. Check your connection and reload. All sections still work from the menu.' : 'Loading game…'}</p>
              <button className="btn primary" onClick={() => window.location.reload()}>Reload</button>
            </div>
          )}
          <h1 className="sr-only">Hema's Developer Journey</h1>
          <Hud visited={progress.visited} explored={explored} collected={progress.collected.length} />
          <p className="keys-hint">Move: WASD / arrows · Interact: E · Pause: Esc</p>
          <AnimatePresence>
            {near && !blocked && (
              <motion.button
                key={near.id}
                className="prompt"
                onClick={interact}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <kbd>E</kbd> Enter {near.label}
              </motion.button>
            )}
          </AnimatePresence>
          <TouchControls canInteract={Boolean(near)} onInteract={interact} />
          {explored === levels.length && <p className="complete" role="status">Journey complete. Thank you for exploring!</p>}
        </main>
      )}

      {panel && (
        <Modal
          eyebrow={levels[index].number}
          title={headings[panel.level]}
          onClose={() => setPanel(null)}
          footer={
            <>
              <button className="btn outline" disabled={index === 0} onClick={() => step(-1)}>
                <ChevronLeft size={16} aria-hidden="true" /> Previous
              </button>
              <button className="text-btn" onClick={() => setPanel(null)}>{inGame ? 'Back to map' : 'Close'}</button>
              <button className="btn outline" disabled={index === levels.length - 1} onClick={() => step(1)}>
                Next <ChevronRight size={16} aria-hidden="true" />
              </button>
            </>
          }
        >
          {panel.level === 'about' && <About />}
          {panel.level === 'skills' && <Skills collected={progress.collected} />}
          {panel.level === 'projects' && <Projects focus={panel.project} />}
          {panel.level === 'experience' && <Experience />}
          {panel.level === 'achievements' && <Achievements />}
          {panel.level === 'contact' && <Contact />}
        </Modal>
      )}

      {help && (
        <Modal narrow title="How to play" onClose={() => setHelp(false)}>
          <ul className="points">
            <li><b>Move:</b> arrow keys or WASD. On a phone or tablet, drag the joystick.</li>
            <li><b>Enter a building:</b> walk to its door, then press E or tap the prompt.</li>
            <li><b>Collect:</b> walk over blue gems to pick up skills.</li>
            <li><b>Pause:</b> Esc, P or the pause button.</li>
            <li><b>Shortcut:</b> the menu opens any section without walking.</li>
          </ul>
          <button className="btn primary" autoFocus onClick={() => setHelp(false)}>
            <Play size={16} aria-hidden="true" /> Let's go
          </button>
        </Modal>
      )}

      {paused && !confirmRestart && (
        <Modal narrow title="Game paused" onClose={() => setPaused(false)}>
          <div className="stack">
            <button className="btn primary" autoFocus onClick={() => setPaused(false)}><Play size={16} aria-hidden="true" /> Resume</button>
            <button className="btn outline" onClick={() => { setPaused(false); setHelp(true) }}>How to play</button>
            <button className="btn outline" onClick={() => setConfirmRestart(true)}><RotateCcw size={16} aria-hidden="true" /> Restart game</button>
            <button className="btn outline" onClick={home}><Home size={16} aria-hidden="true" /> Title screen</button>
          </div>
        </Modal>
      )}

      {confirmRestart && (
        <Modal narrow title="Restart the game?" onClose={() => setConfirmRestart(false)}>
          <p>This clears collected skills and explored levels saved in this browser.</p>
          <div className="actions">
            <button className="btn primary" onClick={restart}>Yes, restart</button>
            <button className="btn outline" autoFocus onClick={() => setConfirmRestart(false)}>Cancel</button>
          </div>
        </Modal>
      )}
    </MotionConfig>
  )
}
