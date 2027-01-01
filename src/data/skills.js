export const skillGroups = [
  { name: 'Programming', skills: ['Java', 'Python', 'C', 'JavaScript'] },
  { name: 'Frontend', skills: ['HTML5', 'CSS3', 'Bootstrap', 'React.js'] },
  { name: 'Backend', skills: ['Node.js', 'Express.js', 'Spring Boot'] },
  { name: 'Databases', skills: ['MySQL', 'MongoDB', 'PostgreSQL'] },
  { name: 'Tools', skills: ['VS Code', 'Git', 'GitHub', 'Postman'] },
  { name: 'UI/UX', skills: ['Figma'] }
]

export const allSkills = skillGroups.flatMap((g) => g.skills)
