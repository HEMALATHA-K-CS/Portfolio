import { useState } from 'react'
import { Menu, X, Pause, Home, Download } from 'lucide-react'
import { levels } from '../data/levels'
import { profile } from '../data/profile'

export default function NavBar({ visited, onOpen, onHome, onPause }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="navbar">
      <button className="brand" onClick={onHome} aria-label="Back to title screen">
        <Home size={18} aria-hidden="true" /> <span>Hemalatha K</span>
      </button>
      <nav aria-label="Portfolio sections" className={open ? 'open' : ''} id="section-nav">
        {levels.map((l) => (
          <button
            key={l.id}
            className={visited.includes(l.id) ? 'seen' : ''}
            onClick={() => {
              setOpen(false)
              onOpen(l.id)
            }}
          >
            {l.nav}
          </button>
        ))}
        <a href={profile.resume} download={profile.resumeFileName}>
          <Download size={15} aria-hidden="true" /> Resume
        </a>
      </nav>
      <div className="nav-actions">
        {onPause && (
          <button className="icon-btn" onClick={onPause} aria-label="Pause game">
            <Pause size={18} />
          </button>
        )}
        <button
          className="icon-btn menu-btn"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="section-nav"
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  )
}
