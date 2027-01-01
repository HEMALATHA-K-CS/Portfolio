import { GraduationCap, Target, Sparkles } from 'lucide-react'
import { profile, education } from '../data/profile'

export default function About() {
  return (
    <>
      <h3 className="name">{profile.name}</h3>
      <p className="accent">{profile.title}</p>
      <p>{profile.intro}</p>
      <h4><GraduationCap size={18} aria-hidden="true" /> Education</h4>
      <div className="grid two">
        {education.map((e) => (
          <article className="card" key={e.school}>
            <h5>{e.school}</h5>
            <p>{e.course}</p>
            {e.results.map((r) => <p className="strong" key={r}>{r}</p>)}
          </article>
        ))}
      </div>
      <h4><Target size={18} aria-hidden="true" /> Career goal</h4>
      <p>{profile.careerGoal}</p>
      <h4><Sparkles size={18} aria-hidden="true" /> Areas of interest</h4>
      <ul className="tags">{profile.interests.map((i) => <li key={i}>{i}</li>)}</ul>
    </>
  )
}
