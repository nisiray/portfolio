import { lazy, useEffect, useRef, useState } from 'react'
import { Layer, useDesktopEffects, useHeroMotion } from './HeroEffects'

const load = () => import('./Particles')
const Particles = lazy(load)


export function ProjectParticles() {
  const host = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const desktop = useDesktopEffects()
  const motion = useHeroMotion()
  const enabled = desktop && motion && (!navigator.hardwareConcurrency || navigator.hardwareConcurrency > 2)
  useEffect(() => {
    if (!enabled || !host.current) return
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      preload.disconnect()
      void load().catch(() => {})
    }, { rootMargin: '180px 0px' })
    preload.observe(host.current)
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting),
      { rootMargin: '-1px 0px' })
    observer.observe(host.current)
    return () => { observer.disconnect(); preload.disconnect() }
  }, [enabled])
  return <div className="project-particles" aria-hidden="true" ref={host}>
    {enabled && visible && <Layer>
      <Particles />
    </Layer>}
  </div>
}
