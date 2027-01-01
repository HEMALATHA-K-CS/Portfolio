import { motion } from 'motion/react'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <ol className="timeline">
      {experience.map((x, i) => (
        <motion.li key={x.company} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }}>
          <p className="accent">{x.role}</p>
          <h3>{x.company}</h3>
          <p>{x.detail}</p>
        </motion.li>
      ))}
    </ol>
  )
}
