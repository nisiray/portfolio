import '../styles/technologies.css'
import { Tooltip } from './Tooltip'
import { mark } from '../data/media'

const slots = {
  figma: ['Figma', 30, 45], codex: ['Codex', 44, 44],
  html: ['HTML5', 21, 21], javascript: ['JavaScript', 20, 20], firebase: ['Firebase', 17, 21],
  python: ['Python', 41, 41], r: ['R', 37, 37], sql: ['SQL', 36, 36], mysql: ['MySQL', 41, 41],
  'power-bi': ['Microsoft Power BI', 40, 40], tableau: ['Tableau', 40, 40], quarto: ['Quarto', 37, 43],
  excel: ['Microsoft Excel', 40, 40], 'scikit-learn': ['scikit-learn', 52, 28], pandas: ['pandas', 52, 52],
  numpy: ['NumPy', 51, 31], linkedin: ['LinkedIn', 38, 38], gmail: ['Gmail', 36, 36],
  whatsapp: ['WhatsApp', 34, 34], github: ['GitHub', 34, 34],
} as const

type LogoProps = {
  id: keyof typeof slots
  name?: string | undefined
  href?: string | undefined
  caption?: string
}

export function Logo({ id, name, href, caption }: LogoProps) {
  const [label, width, height] = slots[id]
  const image = <img className="logo" data-mark={id} src={mark(id)} alt={caption ? '' : name ?? label}
    width={width} height={height} loading="lazy" />
  const destination = id === 'mysql' ? 'https://www.mysql.com/' : href
  if (caption) {
    const content = <>{image}<span className="logo-caption">{caption}</span></>
    return destination
      ? <a href={destination} target="_blank" rel="noopener noreferrer">{content}</a>
      : content
  }
  return <Tooltip href={destination} label={name ?? label}>{image}</Tooltip>
}
