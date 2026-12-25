import type { Mark } from './site.ts'
import type { ProjectId, Slide } from './projects.ts'
import { publication } from './publication.ts'

const releasedMedia = new Set(publication?.media)

export const portrait = { src: '/media/profile/portrait.png', width: 1254, height: 1254 }
export const mark = (id: Mark) => `/media/marks/${id === 'gmail' ? 'gmail-google' : id}.svg`

export const coverArtwork = (id: ProjectId) => `/media/projects/${id}/cover.${id === 'cse-dividend-analyzer' ? 'webp' : 'svg'}`

// Resolve only on demand. Filter unavailable entries before calculating the counter.
export function slideSources(id: ProjectId, slide: Slide) {
  if (!slide.media) return null
  const isPrivate = typeof __PORTFOLIO_RELEASE__ === 'undefined' || !__PORTFOLIO_RELEASE__
  const base = `/${isPrivate && slide.media === 'local' ? 'local' : 'media'}/projects/${id}`
  const key = String(slide.position).padStart(2, '0')
  const cover = coverArtwork(id)
  if (id === 'ticket-master' && slide.media === 'cover') {
    const opening = isPrivate ? '/local/projects/ticket-master/opening' : `${base}/opening`
    if (isPrivate || releasedMedia.has(opening + '.webp')) {
      return { src: opening + '.webp', thumb: opening + '-thumb.webp', retina: opening + '-thumb.webp' }
    }
  }
  if (!isPrivate && slide.media !== 'cover' && !releasedMedia.has(`${base}/gallery/${key}.webp`)) return null
  return slide.media === 'cover'
    ? { src: cover, thumb: cover, retina: cover }
    : { src: `${base}/gallery/${key}.webp`, thumb: `${base}/thumbs/${key}-1x.webp`,
        retina: `${base}/thumbs/${key}-2x.webp` }
}
