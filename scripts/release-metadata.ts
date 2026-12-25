import { createHash } from 'node:crypto'
import { portrait } from '../src/data/media.ts'
import { projectOrder, projects } from '../src/data/projects.ts'
import { site } from '../src/data/site.ts'

const verification = '<meta name="google-site-verification" content="NA_KC4lS56K9XUk23ldNO8gV643vwX8tN0ZSJhW5b-c" />'
const fullName = 'Nisira Yevin Koswatta'
const pageTitle = 'Nisira Yevin'
const siteName = 'Nisira | Portfolio'
const title = 'Nisira Yevin | Portfolio'
const description = 'Portfolio of Nisira Yevin Koswatta, a Business Science undergraduate at the University of Moratuwa. Explore projects in business analytics and quantitative finance.'

const attribute = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

export function publicOrigin(value: string | undefined) {
  if (!value) throw Error('Set PORTFOLIO_ORIGIN to the approved public HTTPS origin')
  const url = new URL(value)
  if (value !== url.origin || url.protocol !== 'https:' || !url.hostname.includes('.') || url.port ||
      !/^[a-z\d.-]+\.[a-z]{2,}$/i.test(url.hostname) || /\.(localhost|invalid|test|example|local)$/i.test(url.hostname) ||
      /(?:^|\.)example\.(com|net|org)$/i.test(url.hostname))
    throw Error('PORTFOLIO_ORIGIN must be the approved HTTPS origin without a path or trailing slash')
  return url.origin
}

export function faviconPath(bytes: Buffer) {
  return '/favicon.svg?v=' + createHash('sha256').update(bytes).digest('hex').slice(0, 12)
}

// Give visitors without JavaScript the same introduction and project summaries.
function textPortfolio() {
  const entries = projectOrder.map(id => {
    const { title, summary, repository } = projects[id]
    const label = repository ? `<a href="${attribute(repository)}" target="_blank" rel="noopener noreferrer">${attribute(title)}</a>` : attribute(title)
    return `<li><h3>${label}</h3><p>${attribute(summary)}</p></li>`
  })
  return `<noscript><main class="container">
      <h1>${fullName}</h1>
      <p>${attribute(site.hero.mobile.split('\n')[0]!)}</p>
      <h2>${attribute(site.projects.title)}</h2>
      <ul>${entries.join('\n')}</ul>
    </main></noscript>`
}

export function releaseMetadata(html: string, origin: string, sharingImage: boolean, favicon: Buffer | undefined,
  channels: { linkedin?: string; github?: string }) {
  const icon = favicon ? faviconPath(favicon) : 'data:,'
  const home = origin + '/'
  const displayName = site.hero.name.replace('\n', ' ')
  const person = { '@type': 'Person', '@id': home + '#person', name: fullName, alternateName: [displayName, pageTitle],
    url: home, image: origin + portrait.src, sameAs: [channels.linkedin, channels.github].filter(Boolean),
    affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Moratuwa' },
    knowsAbout: ['Business Analytics', 'Quantitative Finance'] }
  const website = { '@type': 'WebSite', '@id': home + '#website', name: siteName, url: home,
    alternateName: 'NY Portfolio', publisher: { '@id': person['@id'] } }
  const profile = { '@type': 'ProfilePage', '@id': home + '#profile', name: displayName + ' Portfolio',
    url: home, description, isPartOf: { '@id': website['@id'] }, mainEntity: { '@id': person['@id'] } }
  const schema = { '@context': 'https://schema.org', '@graph': [person, website, profile] }
  const meta = [
    `<link rel="canonical" href="${attribute(home)}">`,
    verification,
    `<meta name="author" content="${fullName}">`,
    '<link rel="license" title="Third-party notices" type="text/plain" href="/credits.txt">',
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${attribute(siteName)}">`,
    `<meta property="og:url" content="${attribute(home)}">`,
    `<meta property="og:title" content="${attribute(title)}">`,
    `<meta property="og:description" content="${attribute(description)}">`,
    `<meta name="twitter:title" content="${attribute(title)}">`,
    `<meta name="twitter:description" content="${attribute(description)}">`,
    `<meta name="twitter:card" content="${sharingImage ? 'summary_large_image' : 'summary'}">`,
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`
  ]
  if (sharingImage) {
    const image = attribute(`${origin}/social/portfolio.png`)
    meta.push(`<meta property="og:image" content="${image}">`, `<meta name="twitter:image" content="${image}">`,
      '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${attribute(`${person.name}, ${site.hero.specialization}`)}">`)
  }
  const result = html.replace('<meta name="robots" content="noindex, nofollow" />', meta.join('\n    '))
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${attribute(description)}" />`)
    .replace('href="data:,"', `href="${icon}"`)
    .replace('<div id="root"></div>', () => `<div id="root">${textPortfolio()}</div>`)
  const head = result.match(/<head>([\s\S]*?)<\/head>/)?.[1]
  if (!head?.includes(meta[0]!) || !head.includes(verification) || !head.includes(`<title>${pageTitle}</title>`) ||
      result.match(/google-site-verification/g)?.length !== 1 || /noindex/i.test(result) || !result.includes('<noscript>') ||
      !result.includes(`name="description" content="${attribute(description)}"`) ||
      !result.includes(`rel="icon" href="${icon}"`))
    throw Error('Release metadata does not match the portfolio HTML template')
  return result
}
