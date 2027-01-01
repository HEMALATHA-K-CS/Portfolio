import { ExternalLink } from 'lucide-react'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import GitHubIcon from '../components/GitHubIcon'

export default function Projects({ focus }) {
  // Entering a building shows only that project; the menu shows all four.
  const shown = focus ? projects.filter((p) => p.id === focus) : projects

  return (
    <div className={focus ? 'grid' : 'grid two'}>
      {shown.map((p) => (
        <article key={p.id} className="card project">
          <img src={p.image} alt="" width="320" height="180" />
          <p className="accent">Project {String(projects.indexOf(p) + 1).padStart(2, '0')}</p>
          <h3>{p.title}</h3>
          <p className="strong">{p.subtitle}</p>
          <p>{p.overview}</p>
          {focus && (
            <>
              <h4>The problem</h4>
              <p>{p.problem}</p>
              <h4>Key features</h4>
              <ul className="points">{p.features.map((t) => <li key={t}>{t}</li>)}</ul>
              <h4>My work</h4>
            </>
          )}
          <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
          <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="actions">
            <a className="btn dark" href={p.repoUrl || profile.github} target="_blank" rel="noreferrer">
              <GitHubIcon /> {p.repoUrl ? 'GitHub' : 'GitHub profile'}
            </a>
            {p.liveUrl && (
              <a className="btn primary" href={p.liveUrl} target="_blank" rel="noreferrer">
                <ExternalLink size={16} aria-hidden="true" /> Live demo
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}
