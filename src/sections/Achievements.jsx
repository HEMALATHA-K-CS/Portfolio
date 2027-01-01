import { useState } from 'react'
import { motion } from 'motion/react'
import { Award, Trophy, ImageIcon } from 'lucide-react'
import { achievements } from '../data/achievements'

export default function Achievements() {
  const [preview, setPreview] = useState(null)
  return (
    <>
      <p>Badges unlocked. Participation certificates are labelled as participation.</p>
      {preview && (
        <div className="preview">
          <img src={preview.image} alt={`${preview.title} certificate`} />
          <button className="btn dark" onClick={() => setPreview(null)}>Close certificate</button>
        </div>
      )}
      <ul className="badges">
        {achievements.map((a, i) => {
          const Icon = a.featured ? Trophy : Award
          return (
            <motion.li
              key={a.id}
              className={a.featured ? 'card featured' : 'card'}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="badge-icon"><Icon size={24} aria-hidden="true" /></div>
              <h3>{a.title}</h3>
              <p>{a.issuer}</p>
              {a.highlights && <ul className="tags">{a.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
              {a.participation ? null : a.image ? (
                <button className="thumb" onClick={() => setPreview(a)}>
                  <img src={a.image} alt={`View ${a.title} certificate`} />
                </button>
              ) : (
                <div className="thumb empty">
                  <ImageIcon size={18} aria-hidden="true" /> Certificate image coming soon
                </div>
              )}
            </motion.li>
          )
        })}
      </ul>
    </>
  )
}
