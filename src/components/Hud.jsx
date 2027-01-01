import { levels } from '../data/levels'
import { allSkills } from '../data/skills'

export default function Hud({ visited, explored, collected }) {
  return (
    <div className="hud">
      <div>
        <strong>Levels explored {explored}/{levels.length}</strong>
        <div
          className="segments"
          role="progressbar"
          aria-label="Levels explored"
          aria-valuemin={0}
          aria-valuemax={levels.length}
          aria-valuenow={explored}
        >
          {levels.map((l) => (
            <span key={l.id} className={visited.includes(l.id) ? 'on' : ''} title={l.title} />
          ))}
        </div>
      </div>
      <div className="skills-count">
        <span className="gem" aria-hidden="true" /> Skills collected {collected}/{allSkills.length}
      </div>
    </div>
  )
}
