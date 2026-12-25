import { useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { projects, type ProjectId } from '../data/projects'
import { coverArtwork, slideSources } from '../data/media'

function Arrows({ move }: { move: (direction: number) => void }) {
  return <>
    <button type="button" className="slide-arrow previous" aria-label="Previous image" onClick={() => move(-1)} />
    <button type="button" className="slide-arrow next" aria-label="Next image" onClick={() => move(1)} />
  </>
}

export function ProjectGallery({ id }: { id: ProjectId }) {
  const viewer = useRef<HTMLDialogElement>(null)
  const inspectionTrigger = useRef<HTMLButtonElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const [inspecting, inspect] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [position, select] = useState(1)
  const [missingThumbs, setMissingThumbs] = useState<number[]>([])
  const [failed, setFailed] = useState<number[]>([])
  const slides = projects[id].gallery.flatMap(slide => {
    const sources = slideSources(id, slide)
    return sources && !failed.includes(slide.position) ? [{ ...slide, ...sources }] : []
  })
  const index = Math.max(0, slides.findIndex(s => s.position === position))
  const current = slides[index]
  const activePosition = current?.position
  const [paintedRatio, setPaintedRatio] = useState<number>()
  const lastRevealed = useRef<number>(1)
  const counter = `${index + 1} / ${slides.length}`

  function move(direction: number) {
    const next = slides[(index + direction + slides.length) % slides.length]
    if (next) {
      setZoom(false)
      select(next.position)
    }
  }

  const navigate = useEffectEvent((event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || slides.length < 2) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    if (!(event.target instanceof HTMLElement) ||
      event.target.closest('.notice, input, textarea, select, [contenteditable], .repository, .logo-target')) return
    event.preventDefault()
    move(event.key === 'ArrowRight' ? 1 : -1)
  })
  // Register before the first paint so an immediate arrow key works with reduced motion.
  useLayoutEffect(() => {
    const dialog = rail.current?.closest('dialog')
    dialog?.addEventListener('keydown', navigate)
    return () => dialog?.removeEventListener('keydown', navigate)
  }, [])

  useLayoutEffect(() => {
    const strip = rail.current
    const tile = strip?.querySelector<HTMLButtonElement>('[aria-pressed=true]')
    if (!strip || !tile) return
    if (strip.contains(document.activeElement)) tile.focus({ preventScroll: true })
    strip.scrollLeft = tile.offsetLeft - (strip.clientWidth - tile.offsetWidth) / 2
    strip.scrollTop = tile.offsetTop - (strip.clientHeight - tile.offsetHeight) / 2
    if (!activePosition || inspecting || activePosition === lastRevealed.current) return
    lastRevealed.current = activePosition
    const scroller = strip.closest('.case-scroll')
    if (!scroller) return
    const tileRect = tile.getBoundingClientRect()
    const viewport = scroller.getBoundingClientRect()
    const shift = tileRect.bottom > viewport.bottom ? tileRect.bottom - viewport.bottom
      : Math.min(tileRect.top - viewport.top, 0)
    if (shift) scroller.scrollBy({ top: shift, behavior: 'instant' })
  }, [index, slides.length, activePosition, inspecting])

  if (!current) return <p role="status">Project images are unavailable.</p>
  const arrows = slides.length > 1 && <Arrows move={move} />
  // Keep the previous bitmap painted while the browser fetches the next source.
  const image = (enlarged = false) => <img src={enlarged && current.media === 'cover' ? coverArtwork(id) : current.src} alt={current.alt}
    onLoad={({ currentTarget: img }) => {
      if (img.closest('.gallery-main')) setPaintedRatio(current.width / current.height)
      if (img.dataset.loaded) img.classList.add('swapped')
      img.dataset.loaded = 'true'
    }}
    onAnimationEnd={event => event.currentTarget.classList.remove('swapped')}
    width={current.width} height={current.height} />
  return (
    <div className="gallery">
      <div className="gallery-stage" onError={() => setFailed(list => [...list, current.position])}>
        <div className="gallery-frame">
          <div className="slide-surface" style={{ width: `min(100cqw, ${100 * (paintedRatio ?? current.width / current.height)}cqh)` }}>
            <button className="gallery-main" ref={inspectionTrigger} type="button" aria-label={'Enlarge ' + current.label}
              aria-haspopup="dialog" onClick={() => { inspect(true); viewer.current?.showModal() }}>
              {image()}
            </button>
            {arrows}
          </div>
        </div>
        <dialog closedby="any" className="viewer" ref={viewer} aria-label={'Enlarged ' + current.label}
          onClose={() => { inspect(false); setZoom(false); inspectionTrigger.current?.focus({ preventScroll: true }) }}>
          <header>
            <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
              {zoom ? 'Fit image' : 'Zoom in'}
            </button>
            <span role="status" aria-atomic="true">{counter}</span>
            <button type="button" className="case-close" aria-label="Close enlarged image"
              onClick={() => viewer.current?.close()} />
          </header>
          <div className="slide-surface">
            <div className={zoom ? 'inspection zoom' : 'inspection'} tabIndex={0} role="region" aria-label="Image inspection">
              {inspecting && image(true)}
            </div>
            {arrows}
          </div>
        </dialog>
        <p role="status" aria-atomic="true">{counter}</p>
      </div>
      <div ref={rail} className="rail" role="group" aria-label="Project screenshots">
        {slides.map((slide, i) => (
          <button key={slide.position} type="button" aria-pressed={i === index}
            aria-label={slide.label} onClick={() => select(slide.position)}>
            <span>
              {missingThumbs.includes(slide.position) ? i + 1 : <img src={slide.thumb} alt=""
                onError={() => setMissingThumbs(list => [...list, slide.position])}
                srcSet={slide.media !== 'cover' ? slide.thumb + ' 1x, ' + slide.retina + ' 2x' : undefined} />}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
