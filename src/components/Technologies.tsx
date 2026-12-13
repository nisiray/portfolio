import { projects, type ProjectId } from '../data/projects'
import { Logo } from './Logo'

export function Technologies({ id, details = false }: { id: ProjectId; details?: boolean }) {
  const project = projects[id]
  const names = project.technologies.split('|').map(item => item.trim())
  const methods = names.slice(project.logos.length)
  if (details) {
    for (const chip of project.chips) if (!methods.includes(chip)) methods.push(chip)
  }
  return (
    <div className="technologies">
      {project.logos.map((logo, index) => (
        <Logo key={logo} id={logo} name={names[index] === 'Excel Solver' ? 'Excel Solver' : undefined} />
      ))}
      {methods.map(method => <span key={method} data-method={method}>{method}</span>)}
    </div>
  )
}
