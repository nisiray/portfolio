import { cvPath } from '../data/actions'
import { site } from '../data/site'
import { portrait } from '../data/media'
import { publication } from '../data/publication'
import { ActionBorder, effects, HeroSky, HeroText, PortraitReveal, useDesktopEffects, useHeroMotion } from '../components/HeroEffects'

export function Hero() {
  const { hero } = site
  const animate = useHeroMotion()
  const interactive = useDesktopEffects() && animate
  const cv = typeof __PORTFOLIO_RELEASE__ !== 'undefined' && __PORTFOLIO_RELEASE__ ? publication?.cv : cvPath
  return (
    <section className="hero-band" aria-labelledby="name">
      {interactive && <HeroSky />}
      <div className="container hero">
        <div className="intro">
          <p className="greeting">{hero.greeting}</p>
          <HeroText animate={animate} />
          {(['mobile', 'desktop'] as const).map(version => (
            <div key={version} className={`biography biography-${version}`}>
              {hero[version].split('\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          ))}
          <div className="actions">
            <a href="#projects">{hero.view}{interactive && <ActionBorder />}</a>
            <a className="download" href={cv ?? undefined} role={cv ? undefined : 'link'} aria-disabled={!cv || undefined}
              target="_blank" rel="noopener noreferrer">
              {hero.download}{interactive && cv && <ActionBorder light />}
            </a>
          </div>
        </div>
        <div className="portrait">
          <div>
            <img {...portrait} alt={hero.name.replace('\n', ' ')} fetchPriority="high" loading="eager" />
            {interactive && effects.veil && <PortraitReveal />}
          </div>
        </div>
      </div>
    </section>
  )
}
