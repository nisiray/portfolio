import { createHash } from 'node:crypto'
import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { relative, resolve, sep } from 'node:path'
import { coverArtwork, mark, portrait } from '../src/data/media.ts'
import { projectOrder, projects } from '../src/data/projects.ts'
import { marks } from '../src/data/site.ts'

type Channels = Partial<Record<'linkedin' | 'gmail' | 'whatsapp' | 'github', string>>
type Clearance = { approval: string; files: Record<string, string>; channels?: Channels }

const fontPath = 'fonts/inter-693b77d4.woff2'
const requiredAssets = [fontPath, 'fonts/OFL.txt', portrait.src.slice(1),
  ...marks.map(key => mark(key).slice(1)), ...projectOrder.map(id => coverArtwork(id).slice(1))]
const optionalAssets = ['favicon.svg', 'social/portfolio.png', 'cv/Nisira-Koswatta-CV.pdf']
const sources = ['SplitFlapText', 'TextType', 'Galaxy', 'DitherVeil', 'StarBorder']
  .flatMap(name => [name + '.jsx', name + '.css'])
const noticesPath = 'motion/NOTICE.txt'
const screenshotGroups = projectOrder.flatMap(id => projects[id].gallery.flatMap(slide => {
  if (slide.position === 1) return id === 'ticket-master' ? [[
    'media/projects/ticket-master/opening.webp', 'media/projects/ticket-master/opening-thumb.webp'
  ]] : []
  const position = String(slide.position).padStart(2, '0')
  const base = `media/projects/${id}`
  return [[`${base}/gallery/${position}.webp`, `${base}/thumbs/${position}-1x.webp`, `${base}/thumbs/${position}-2x.webp`]]
}))

function readChannels(channels: Channels = {}) {
  const hosts = { linkedin: 'www.linkedin.com', whatsapp: 'wa.me', github: 'github.com' }
  for (const [key, target] of Object.entries(channels)) {
    if (key === 'gmail' && /^mailto:[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(target)) continue
    if (!Object.hasOwn(hosts, key)) throw Error('Unapproved contact channel')
    const url = new URL(target)
    if (url.origin !== `https://${hosts[key as keyof typeof hosts]}` || url.username || url.password || url.pathname === '/')
      throw Error('Invalid approved contact destination: ' + key)
  }
  return channels
}

export function readReleaseInput() {
  const directory = resolve('release-input')
  const clearance = resolve(directory, 'release.json')
  if (!existsSync(clearance)) throw Error('Public release blocked. Owner-approved release-input/release.json is required.')
  if (realpathSync(directory) !== directory || realpathSync(clearance) !== clearance)
    throw Error('Release approval and staged resources must reside within release-input')
  const { approval, files, channels }: Clearance = JSON.parse(readFileSync(clearance, 'utf8'))
  if (typeof approval !== 'string' || !approval.trim() || !files || typeof files !== 'object' || Array.isArray(files))
    throw Error('Missing owner approval reference or release file hashes')

  const motion = sources.map(file => `motion/${file}`)
  const required = [...requiredAssets, ...motion, noticesPath]
  const allowed = new Set([...required, ...optionalAssets, ...screenshotGroups.flat()])
  const assets = new Map<string, Buffer>()
  for (const [file, sha256] of Object.entries(files)) {
    if (!allowed.has(file) || !/^[a-f0-9]{64}$/.test(sha256)) throw Error('Invalid release resource record: ' + file)
    const path = realpathSync(resolve(directory, file))
    if (relative(directory, path) !== file.split('/').join(sep)) throw Error('Release resource is redirected: ' + file)
    const data = readFileSync(path)
    if (createHash('sha256').update(data).digest('hex') !== sha256) throw Error('Release asset hash mismatch: ' + file)
    assets.set(file, data)
  }
  for (const file of required) if (!assets.has(file)) throw Error('Missing cleared required resource: ' + file)
  for (const group of screenshotGroups) {
    if (group.some(file => assets.has(file)) && !group.every(file => assets.has(file)))
      throw Error('Missing cleared gallery variant: ' + group[0])
  }
  const animations = new Map(sources.map((file, index) => [file, assets.get(motion[index]!)!]))
  const notices = assets.get(noticesPath)!.toString('utf8')
  if (!notices.includes('Commons Clause') || !notices.includes('David Haz') || notices.includes('-->'))
    throw Error('Missing or invalid distribution notice for cleared motion sources')
  for (const file of [...motion, noticesPath]) assets.delete(file)
  return { assets, animations, notices, channels: readChannels(channels), fontPath }
}
