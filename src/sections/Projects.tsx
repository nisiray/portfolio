import { ProjectParticles } from '../components/ProjectParticles'
import { useRef, useState } from 'react'
import { projectOrder, type ProjectId } from '../data/projects'
import { site } from '../data/site'
import { ProjectCard } from '../components/ProjectCard'
import { Notice } from '../components/Notice'
import { SectionHeading } from '../components/SectionHeading'
import '../styles/projects.css'

type ProjectRequest = { id: ProjectId; opener: HTMLButtonElement }
type ActiveProject = ProjectRequest & { Details: typeof import('../components/ProjectDetails').default }

export function Projects() {
  const [active, setActive] = useState<ActiveProject | null>(null)
  const pending = useRef<ProjectRequest | null>(null)
  const unavailable = useRef<HTMLDialogElement>(null)

  async function openProject(id: ProjectId, opener: HTMLButtonElement) {
    const request = { id, opener }
    pending.current = request
    try {
      const { default: Details } = await import('../components/ProjectDetails')
      if (pending.current === request) setActive({ ...request, Details })
    } catch {
      if (pending.current !== request) return
      opener.focus({ preventScroll: true })
      unavailable.current?.showModal()
    } finally {
      if (pending.current === request) pending.current = null
    }
  }
  return (
    <section id="projects" tabIndex={-1}>
      <ProjectParticles />
      <div className="container">
        <SectionHeading {...site.projects} />
        <div className="project-grid">
          {projectOrder.map(id => <ProjectCard key={id} id={id} onOpen={opener => { void openProject(id, opener) }} />)}
        </div>
      </div>
      <Notice kind="projectUnavailable" ref={unavailable} />
      {active && <active.Details key={active.id} id={active.id} onClose={() => {
          active.opener.focus({ preventScroll: true })
          setActive(null)
        }} />}
    </section>
  )
}
