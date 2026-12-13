import { site, skillLabels } from '../data/site'
import { Logo } from '../components/Logo'
import { SectionHeading } from '../components/SectionHeading'
import '../styles/skills.css'

const { groups } = site.skills

function SkillCard({ group }: { group: typeof groups[number] }) {
  return (
    <div className="skill-card">
      <h3>{group.title}</h3>
      {'logos' in group ? (
        <ul className="logos">
          {group.logos.map(id => (
            <li key={id}>
              <Logo id={id} caption={skillLabels[id]} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="text-skills">
          {group.items.map(item => <li key={item}>{item}</li>)}
        </ul>
      )}
    </div>
  )
}

export function Skills() {
  return (
    <section className="skills" id="skills" tabIndex={-1}>
      <div className="container">
        <SectionHeading {...site.skills} />
        <div className="skill-grid">
          {groups.map(group => <SkillCard key={group.title} group={group} />)}
        </div>
      </div>
    </section>
  )
}
