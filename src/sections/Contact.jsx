import { useState } from 'react'
import { Mail, Phone, Link2, Download, Copy, Send } from 'lucide-react'
import { profile } from '../data/profile'
import GitHubIcon from '../components/GitHubIcon'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const send = (e) => {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\nFrom: ${form.name} <${form.email}>`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('Your email app should open with the message filled in. Press send there to deliver it. If nothing opened, copy the address and email me directly.')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email address copied.')
    } catch {
      setStatus(`Copy this address: ${profile.email}`)
    }
  }

  return (
    <div className="grid two">
      <div>
        <ul className="contact-list">
          <li><Mail size={18} aria-hidden="true" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><Phone size={18} aria-hidden="true" /><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
          <li><Link2 size={18} aria-hidden="true" /><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a></li>
          <li><GitHubIcon size={18} /><a href={profile.github} target="_blank" rel="noreferrer">GitHub profile</a></li>
        </ul>
        <div className="actions">
          <a className="btn primary" href={profile.resume} download={profile.resumeFileName}>
            <Download size={16} aria-hidden="true" /> Download Resume
          </a>
          <button className="btn outline" onClick={copy}><Copy size={16} aria-hidden="true" /> Copy email</button>
        </div>
      </div>
      <form onSubmit={send}>
        <label>Name<input name="name" value={form.name} onChange={change} required autoComplete="name" /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={change} required autoComplete="email" /></label>
        <label>Message<textarea name="message" rows="4" value={form.message} onChange={change} required /></label>
        <p className="note">This site has no server. Submitting opens your own email app; nothing is stored or sent by this page.</p>
        <button className="btn primary" type="submit"><Send size={16} aria-hidden="true" /> Open in email app</button>
        <p className="status" role="status">{status}</p>
      </form>
    </div>
  )
}
