import { Component, lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { site } from '../data/site'
import Flap from 'prepared/SplitFlapText.jsx'
import Type from 'prepared/TextType.jsx'
import '../styles/hero-effects.css'

// Each switch removes its own optional layer without changing layout or actions.
export const effects = { name: true, specialization: true, galaxy: true, veil: true, borders: true }
const Stars = lazy(() => import('prepared/StarBorder.jsx'))
const Galaxy = lazy(() => import('prepared/Galaxy.jsx'))
const Dither = lazy(() => import('prepared/DitherVeil.jsx'))

// Only decoration is inside these boundaries. Text, image and links stay mounted.
export class Layer extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? null : <Suspense fallback={null}>{this.props.children}</Suspense>
  }
}

export function useHeroMotion() {
  const [enabled, enable] = useState(() => matchMedia('(prefers-reduced-motion: no-preference)').matches
    && 'IntersectionObserver' in window && 'ResizeObserver' in window)
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    if (query.matches || !window.IntersectionObserver || !window.ResizeObserver) return
    const stop = () => enable(false)
    query.addEventListener('change', stop)
    return () => {
      query.removeEventListener('change', stop)
    }
  }, [])
  return enabled
}

// Match the intermediate glyphs to the fixed Inter advances, especially the two i's.
function nameCharset(letter: string) {
  if (letter === 'i') return 'ilItr'
  if (letter === 'r' || letter === 't') return 'filrIt'
  if (letter === 'w' || letter === letter.toUpperCase()) return 'ABCDEFGHJKLMNOPQRSTUVXYZ'
  return 'abcdefhknosuvxz'
}

const nameLines = site.hero.name.split('\n')

function Name() {
  const [done, finish] = useState(false)
  const lines = useRef<HTMLDivElement>(null)
  // Keep the advances of the actual Inter heading, including kerned pairs.
  useLayoutEffect(() => {
    const root = lines.current
    const text = root?.previousElementSibling?.firstChild
    if (!root || !(text instanceof Text)) return
    const measure = () => {
      if (!root.isConnected) return
      const range = document.createRange()
      const widths = Array.from(text.data, (char, index) => {
        range.setStart(text, index)
        range.setEnd(text, index + 1)
        return char === '\n' ? 0 : range.getBoundingClientRect().width
      }).filter(Boolean)
      root.querySelectorAll<HTMLElement>('[data-glyph]').forEach((tile, i) => {
        tile.style.width = widths[i] + 'px'
      })
    }
    measure()
    void document.fonts.ready.then(measure)
  }, [])
  // Allow the first paint 160ms, then 250ms between lines + 7 × 70ms + 8 × 200ms = 2.5s.
  return done ? null : <div ref={lines} className="flap-lines" aria-hidden="true">
    {nameLines.map((line, index) => <Flap key={line} text={line}
      tileStyle="minimal" padTo={0} depth={0} gap={0} tileRadius={0} textColor="var(--ink)"
      loop={false} order="left" initialDelay={160 + index * 250} charsetFor={nameCharset}
      flipsPerChar={7} flipDuration={0.2} stagger={0.07}
      onComplete={index === nameLines.length - 1 ? () => finish(true) : undefined} />)}
  </div>
}

function Specialization() {
  const [done, finish] = useState(false)
  return done ? null : <span className="typed-line" aria-hidden="true">
    <Type as="span" text={site.hero.specialization} initialDelay={60} typingSpeed={16}
      loop={false} showCursor={false} onSentenceComplete={() => finish(true)} />
  </span>
}

export function HeroText({ animate }: { animate: boolean }) {
  return <>
    <div className="hero-name">
      <h1 id="name">{site.hero.name}</h1>
      {animate && effects.name && <Layer><Name /></Layer>}
    </div>
    <p className="specialization">
      <span>{site.hero.specialization}</span>
      {animate && effects.specialization && <Layer><Specialization /></Layer>}
    </p>
  </>
}

export function useDesktopEffects() {
  const [query] = useState(() => matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)'))
  const [desktop, setDesktop] = useState(query.matches)
  useEffect(() => {
    const update = () => setDesktop(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [query])
  return desktop
}

// Listen on the original link or clipping box. Decorative canvases never take input.
function useInteraction(keyboard: boolean) {
  const host = useRef<HTMLDivElement>(null)
  const point = useRef({ x: 0, y: 0 })
  const [mounted, mount] = useState(false)
  useEffect(() => {
    const layer = host.current
    const target = layer?.parentElement
    if (!layer || !target) return
    let timer: ReturnType<typeof setTimeout>
    let inside = false
    const update = () => {
      clearTimeout(timer)
      const active = inside || (keyboard && target.matches(':focus-visible'))
      layer.toggleAttribute('data-active', active)
      if (active) mount(true)
      else timer = setTimeout(() => mount(false), 200)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      point.current.x = e.clientX
      point.current.y = e.clientY
      if (!inside) { inside = true; update() }
    }
    const leave = () => { inside = false; update() }
    target.addEventListener('pointermove', move)
    target.addEventListener('pointerenter', move)
    target.addEventListener('pointerleave', leave)
    target.addEventListener('focus', update)
    target.addEventListener('blur', update)
    return () => {
      clearTimeout(timer)
      target.removeEventListener('pointermove', move)
      target.removeEventListener('pointerenter', move)
      target.removeEventListener('pointerleave', leave)
      target.removeEventListener('focus', update)
      target.removeEventListener('blur', update)
    }
  }, [keyboard])
  return { host, mounted, point }
}

export function ActionBorder({ light = false }: { light?: boolean }) {
  const { host, mounted } = useInteraction(true)
  return effects.borders && <span ref={host} className="action-light" aria-hidden="true">
    {mounted && <Layer>
    <Stars as="span" aria-hidden="true" theme={light ? 'light' : 'dark'}
      color={light ? '#1A6557' : '#C9F4DC'} trailColor={light ? '#509985' : '#72CEAE'}
      borderColor="transparent" backgroundColor="transparent" clickPulse={false} hover="none"
      thickness={1.6} radius={6} duration={2.75} glow={0.24} trailLength={0.32} />
    </Layer>}
  </span>
}

export function HeroSky() {
  const [ready, setReady] = useState(false)
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = host.current
    if (!node) return
    // Avoid creating a graphics context when the visitor already left the hero.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      setReady(true)
    })
    const timer = setTimeout(() => observer.observe(node), 1250)
    return () => { clearTimeout(timer); observer.disconnect() }
  }, [])
  return effects.galaxy && <div ref={host} className="hero-sky" aria-hidden="true">
    {ready && <Layer>
      <Galaxy transparent lightMode starColors={['#1A6557', '#508679', '#97A799']}
        layers={2} dpr={0.7} density={1.25} starSize={1.5} opacity={0.36}
        starSpeed={0.23} rotationSpeed={0.012} glowIntensity={0.42}
        flareIntensity={0.35} twinkleIntensity={0.12} intro={false}
        mouseInteraction mouseRepulsion repulsionStrength={0.38} clickWarp={false} />
    </Layer>}
  </div>
}

export function PortraitReveal() {
  const { host, mounted, point } = useInteraction(false)
  const [image, setImage] = useState<HTMLImageElement>()
  useEffect(() => {
    const img = host.current?.previousElementSibling
    if (!(img instanceof HTMLImageElement)) return
    let cancelled = false
    void img.decode().then(() => { if (!cancelled) setImage(img) }).catch(() => {})
    return () => { cancelled = true }
  }, [host])
  return <div className="portrait-veil" ref={host} aria-hidden="true">
    {mounted && image && <Layer><Dither src={image} startPoint={point} fit="contain" palette="rgb" levels={4}
      pattern="bayer" pixelSize={3} inkColor="#000000" paperColor="#FFFFFF"
      revealRadius={74} linger={0.22} clickBurst={false} /></Layer>}
  </div>
}
