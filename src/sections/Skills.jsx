import { useState } from 'react'
import { Check } from 'lucide-react'
import { skillGroups, allSkills } from '../data/skills'

export default function Skills({ collected }) {
  const [filter, setFilter] = useState('All')
  const shown = skillGroups.filter((g) => filter === 'All' || g.name === filter)
  return (
    <>
      <p>
        You have collected {collected.length} of {allSkills.length} skill gems. Gems are scattered along the paths; all
        skills are listed here either way.
      </p>
      <div className="filters" role="group" aria-label="Filter skills">
        {['All', ...skillGroups.map((g) => g.name)].map((name) => (
          <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
        ))}
      </div>
      {shown.map((group) => (
        <section key={group.name}>
          <h4>{group.name}</h4>
          <ul className="skill-cards">
            {group.skills.map((s) => (
              <li key={s} className={collected.includes(s) ? 'got' : ''}>
                <span className="gem" aria-hidden="true" />
                {s}
                {collected.includes(s) && <Check size={15} aria-label="collected" />}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
