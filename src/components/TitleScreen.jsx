import { motion } from 'motion/react'
import { Play, FileText, RotateCcw } from 'lucide-react'
import { profile } from '../data/profile'

export default function TitleScreen({ started, onStart, onNewGame }) {
  return (
    <main className="title-screen">
      <div className="scenery" aria-hidden="true">
        <div className="hill back" />
        <div className="hill front" />
        <div className="walker">
          <div className="hair" />
          <div className="head" />
          <div className="body" />
          <div className="leg l" />
          <div className="leg r" />
        </div>
      </div>
      <motion.div className="title-card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="role">{profile.title}</p>
        <h1>HELLO, I'M {profile.firstName.toUpperCase()}</h1>
        <h2>Welcome to My Developer Journey</h2>
        <p>Explore my skills, projects, experience and achievements through an interactive portfolio.</p>
        <div className="actions">
          <button className="btn primary" onClick={onStart}>
            <Play size={18} aria-hidden="true" /> START EXPLORING
          </button>
          <a className="btn ghost" href={profile.resume} target="_blank" rel="noreferrer">
            <FileText size={18} aria-hidden="true" /> VIEW RESUME
          </a>
        </div>
        {started && (
          <button className="text-btn" onClick={onNewGame}>
            <RotateCcw size={14} aria-hidden="true" /> Start a new game (clears saved progress)
          </button>
        )}
        <p className="hint">In a hurry? Every section is one click away in the menu above.</p>
      </motion.div>
    </main>
  )
}
