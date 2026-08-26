import { NAV, LINKS, IMAGES } from '../data.js'

export default function Header() {
  return (
    <header className="header">
      <div className="progress" aria-hidden="true" />
      <div className="container header-inner">
        <a className="brand" href="#top">
          <img src={IMAGES.logo} alt="" />
          <span>Intelligent_Terminal</span>
          <span className="cursor-block" aria-hidden="true" />
        </a>
        <nav className="nav">
          {NAV.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a className="nav-github" href={LINKS.repo} target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
