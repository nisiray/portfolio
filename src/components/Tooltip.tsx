import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import '../styles/tooltip.css'

export function Tooltip({ label, children, href }: { href?: string | undefined; label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const touch = useRef(false)
  const tip = useRef<HTMLSpanElement>(null)
  const id = useId()

  useLayoutEffect(() => {
    const node = tip.current
    const anchor = node?.parentElement
    if (!node || !anchor) return
    // A transformed card otherwise becomes the containing block for fixed tips.
    node.showPopover?.()
    function place() {
      if (!node || !anchor) return
      const box = anchor.getBoundingClientRect()
      const center = box.left + (box.width - node.offsetWidth) / 2
      node.style.left = Math.max(8, Math.min(center, innerWidth - node.offsetWidth - 8)) + 'px'
      node.style.top = (box.top >= node.offsetHeight + 8 ? box.top - node.offsetHeight : box.bottom) + 'px'
    }
    function dismiss(event: Event) {
      if (event instanceof KeyboardEvent) {
        if (event.key !== 'Escape') return
        event.preventDefault()
      } else if (anchor?.contains(event.target as Node)) return
      setOpen(false)
    }
    function onScroll() {
      if (touch.current) setOpen(false)
      else place()
    }
    place()
    window.addEventListener('keydown', dismiss)
    window.addEventListener('pointerdown', dismiss)
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('keydown', dismiss)
      window.removeEventListener('pointerdown', dismiss)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', place)
    }
  }, [open])

  const Target = href ? 'a' : 'span'
  const external = href?.startsWith('https://')
  return (
    <Target className="logo-target" tabIndex={0} role={href ? undefined : 'group'} aria-label={label}
      href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}
      aria-describedby={open ? id : undefined}
      onFocus={event => { if (!touch.current || event.currentTarget.matches(':focus-visible')) setOpen(true) }}
      onBlur={() => setOpen(false)}
      onPointerEnter={event => {
        touch.current = event.pointerType === 'touch'
        if (!touch.current) setOpen(true)
      }}
      onClick={() => { if (touch.current) setOpen(value => !value) }}
      onPointerLeave={event => { if (event.pointerType !== 'touch') setOpen(false) }}>
      {children}
      {open && <span popover="manual" role="tooltip" id={id} ref={tip}>{label}</span>}
    </Target>
  )
}
