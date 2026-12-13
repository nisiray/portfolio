import { ProjectButton } from './ProjectButton'
import { Technologies } from './Technologies'
import { coverArtwork } from '../data/media'
import { projects, type ProjectId } from '../data/projects'

export function ProjectCard({ id, onOpen }: { id: ProjectId; onOpen: (button: HTMLButtonElement) => void }) {
  const project = projects[id]
  const cover = project.gallery[0]
  return (
    <article className="project-card" data-project={id} aria-labelledby={id}>
      {cover && <img src={coverArtwork(id)} alt={cover.alt} loading="lazy"
        width={cover.width} height={cover.height} />}
      <p className="category">{project.category}</p>
      <h3 id={id}>{project.title}</h3>
      <p className="summary">{project.summary}</p>
      <Technologies id={id} />
      <ProjectButton onOpen={onOpen} label={project.action} title={project.title} />
    </article>
  )
}
