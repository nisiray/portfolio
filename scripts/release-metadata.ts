import { createHash } from 'node:crypto'
import { site } from '../src/data/site.ts'

const title = 'Nisira Yevin | Portfolio'
const description = 'Explore my projects, technical expertise and experience in business analytics, finance and technology.'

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

export function releaseMetadata(html: string, origin: string, sharingImage: boolean, favicon: Buffer | undefined) {
  const icon = favicon ? faviconPath(favicon) : 'data:,'
  const home = origin + '/'
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: site.hero.name.replace('\n', ' '),
    url: home, affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Moratuwa' },
    knowsAbout: ['Business Analytics', 'Quantitative Finance'] }
  const meta = [
    `<link rel="canonical" href="${attribute(home)}">`,
    '<link rel="license" title="Third-party notices" type="text/plain" href="/credits.txt">',
    '<meta property="og:type" content="website">',
    `<meta property="og:url" content="${attribute(home)}">`,
    `<meta property="og:title" content="${attribute(title)}">`,
    `<meta property="og:description" content="${attribute(description)}">`,
    `<meta name="twitter:title" content="${attribute(title)}">`,
    `<meta name="twitter:description" content="${attribute(description)}">`,
    `<meta name="twitter:card" content="${sharingImage ? 'summary_large_image' : 'summary'}">`,
    `<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}</script>`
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
  if (!result.includes(meta[0]!) || /noindex/i.test(result) ||
      !result.includes(`name="description" content="${attribute(description)}"`) ||
      !result.includes(`rel="icon" href="${icon}"`))
    throw Error('Release metadata does not match the portfolio HTML template')
  return result
}
