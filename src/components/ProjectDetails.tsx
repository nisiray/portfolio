import { useLayoutEffect, useRef } from 'react'
import { projects, type ProjectId, type Project } from '../data/projects'
import { mark } from '../data/media'
import { Technologies } from './Technologies'
import { ProjectGallery } from './ProjectGallery'
import { Notice } from './Notice'
import '../styles/details.css'

function RepositoryAction({ url }: { url: Project['repository'] }) {
  const notice = useRef<HTMLDialogElement>(null)
  const label = <>
    <img src={mark('github')} width="18" height="18" alt="" />
    <span>View GitHub</span>
  </>
  return url ? (
    <a className="repository" aria-label="View GitHub" href={url} target="_blank" rel="noopener noreferrer">{label}</a>
  ) : (
    <>
      <button className="repository" type="button" aria-label="View GitHub" aria-haspopup="dialog"
        onClick={() => notice.current?.showModal()}>{label}</button>
      <Notice kind="repository" ref={notice} />
    </>
  )
}

export default function ProjectDetails({ id, onClose }: { id: ProjectId; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const project = projects[id]
  const close = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    dialog.current?.showModal()
    close.current?.focus()
  }, [])

  function dismiss() {
    const node = dialog.current
    if (!node?.open || node.hasAttribute('data-closing')) return
    // Keep native focus containment and scroll lock through the short exit.
    node.setAttribute('data-closing', '')
    const transitions = node.getAnimations()
    if (!transitions.length) return node.close()
    void Promise.allSettled(transitions.map(effect => effect.finished)).then(() => node.close())
  }

  return (
    <dialog closedby="any" ref={dialog} className="details" data-case={id} aria-labelledby="detail-label case-name"
      onCancel={event => {
        if (event.target !== event.currentTarget) return
        event.preventDefault()
        dismiss()
      }}
      onClose={event => { if (event.target === dialog.current) onClose() }}>
      <div className="case-scroll">
        <header>
          <h2 id="detail-label">Project details</h2>
          <button ref={close} type="button" className="case-close" aria-label="Close project"
            onClick={dismiss} />
        </header>
        <ProjectGallery id={id} />
        <div className="identity">
          <div className="case-title">
            <h3 id="case-name">{project.title}</h3>
            <RepositoryAction url={project.repository} />
          </div>
          <p>{project.overlayCategory}</p>
          <Technologies id={id} details />
        </div>
        <section className="about">
          <h4>About the Project</h4>
          {project.description.map(text => <p key={text}>
            {id === 'investment-portfolio'
              ? <>{text.slice(0,12)}<span>{text.slice(12,590)}</span>{text.slice(590)}</>
              : text}
          </p>)}
        </section>
        <section>
          <h4>Key Highlights</h4>
          <ul className="highlights">
            {project.highlights.map(text => {
              const emphasis = 'bcrypt password hashing.'
              return <li key={text}><span aria-hidden="true">✓</span><span>
                {text.endsWith(emphasis)
                  ? <>{text.slice(0,-emphasis.length)}<strong>{emphasis}</strong></>
                  : text}
              </span></li>
            })}
          </ul>
        </section>
      </div>
    </dialog>
  )
}
