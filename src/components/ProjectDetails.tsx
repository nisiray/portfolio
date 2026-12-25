import { useLayoutEffect, useRef } from 'react'
import { projects, type ProjectId, type Project } from '../data/projects'
import { mark } from '../data/media'
import { Technologies } from './Technologies'
import { ProjectGallery } from './ProjectGallery'
import { Notice } from './Notice'
import '../styles/details.css'

function caseText(text: string, references: Project['references']) {
  const link = references?.find(item => text.includes(item.phrase))
  if (!link) return text
  const [before, after] = text.split(link.phrase)
  return <>{before}<a className="case-reference" href={link.url} target="_blank"
    rel="noopener noreferrer">{link.phrase}</a>{after}</>
}

function RepositoryAction({ url, name = 'View GitHub' }: { url: Project['repository']; name?: string }) {
  const notice = useRef<HTMLDialogElement>(null)
  const label = <>
    <img src={mark('github')} width="18" height="18" alt="" />
    <span>{name}</span>
  </>
  return url ? (
    <a className="repository" aria-label={name} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
  ) : (
    <>
      <button className="repository" type="button" aria-label={name} aria-haspopup="dialog"
        onClick={() => notice.current?.showModal()}>{label}</button>
      <Notice kind="repository" ref={notice} />
    </>
  )
}

export default function ProjectDetails({ id, onClose }: { id: ProjectId; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const project: Project = projects[id]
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
            <RepositoryAction url={project.repository} name={project.dashboardFolder ? 'View on GitHub' : 'View GitHub'} />
          </div>
          <p>{project.overlayCategory}</p>
          <Technologies id={id} details />
          {project.dashboardFolder && <div className="dashboard-access">
            <a className="dashboard-download" href={project.dashboardFolder} target="_blank"
              rel="noopener noreferrer" aria-describedby="dashboard-location">Download Power BI Dashboard</a>
            <span id="dashboard-location">Opens the Google Drive folder containing the PBIX file.</span>
          </div>}
        </div>
        <section className="about">
          <h4>About the Project</h4>
          {project.description.map(text => <p key={text}>
            {id === 'investment-portfolio'
              ? <>{text.slice(0,12)}<span>{text.slice(12,590)}</span>{text.slice(590)}</>
              : caseText(text, project.references)}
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
                  : caseText(text, project.references)}
              </span></li>
            })}
          </ul>
        </section>
        {project.disclaimer && <section className="case-disclaimer">
          <h4>Disclaimer</h4>
          <p>{project.disclaimer}</p>
        </section>}
      </div>
    </dialog>
  )
}
