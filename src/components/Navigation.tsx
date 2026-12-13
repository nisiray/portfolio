import { site } from '../data/site'

export function Navigation() {
  return (
    <header className="container masthead">
      <nav aria-label="Main">
        {Object.entries(site.navigation).map(([id, label]) =>
          <a key={id} href={'#' + id}>{label}</a>)}
      </nav>
    </header>
  )
}
