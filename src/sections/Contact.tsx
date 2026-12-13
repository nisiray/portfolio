import { useEffect, useState } from 'react'
import { Logo } from '../components/Logo'
import { ContactForm } from '../components/ContactForm'
import { site } from '../data/site'
import { publication, type Channels } from '../data/publication'
import '../styles/contact.css'

const channels = ['linkedin', 'gmail', 'whatsapp', 'github'] as const
const destinations: Promise<Channels> | undefined = typeof __PORTFOLIO_RELEASE__ !== 'undefined' && __PORTFOLIO_RELEASE__
  ? undefined : fetch('/local/links', { headers: { 'X-Portfolio': 'links' } })
  .then(response => response.ok ? response.json() : {})
  .catch(() => ({}))

export function Contact() {
  const [links, setLinks] = useState<Channels>(publication?.channels ?? {})
  useEffect(() => {
    void destinations?.then(setLinks)
  }, [])
  const { contact } = site
  return (
    <section id="contact" tabIndex={-1}>
      <div className="container contact-row">
        <div className="contact-info">
          <h2>{contact.title}</h2>
          <p>{contact.intro}</p>
          <div className="channels">
            {channels.map(id => (
              <Logo key={id} id={id} href={links[id]} />
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

export function Footer() {
  return <footer>{site.copyright}</footer>
}
