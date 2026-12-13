// A native modal can cover the section without changing its intersection.
export function observeScene(container: HTMLElement, setRunning: (value: boolean) => void) {
  let inView = false
  let resume: number | undefined
  const update = () => setRunning(inView && resume === undefined && !document.hidden && !document.querySelector('.details[open]'))
  // Hold the last frame throughout a scroll burst, including inertial scrolling.
  const scroll = () => {
    if (resume === undefined) setRunning(false)
    window.clearTimeout(resume)
    resume = window.setTimeout(() => {
      resume = undefined
      update()
    }, 140)
  }
  window.addEventListener('scroll', scroll, { passive: true })
  const viewport = new IntersectionObserver(entries => {
    inView = entries.some(entry => entry.isIntersecting)
    update()
  }, { rootMargin: '-1px 0px' })
  viewport.observe(container)
  const dialogs = new MutationObserver(update)
  const projects = document.getElementById('projects')
  if (projects) dialogs.observe(projects, { childList: true })
  document.addEventListener('visibilitychange', update)
  return () => {
    window.removeEventListener('scroll', scroll)
    window.clearTimeout(resume)
    viewport.disconnect()
    dialogs.disconnect()
    document.removeEventListener('visibilitychange', update)
  }
}
