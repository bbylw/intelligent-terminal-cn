import { NAV, LINKS, VERSION } from '../data.js'

export default function Header({ active }) {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a className="brand" href="#top">
          <img
            className="brand-mark"
            src={`${import.meta.env.BASE_URL}favicon.svg`}
            alt=""
            width="26"
            height="26"
          />
          <span className="brand-name">
            Intelligent <b>Terminal</b>
          </span>
          <span className="brand-ver">v{VERSION}</span>
        </a>

        <nav className="tabs" aria-label="页面导航">
          {NAV.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className={active === href ? 'is-active' : undefined}
              aria-current={active === href ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="topbar-end">
          <a className="quiet-link" href={LINKS.repo} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn btn-primary btn-sm" href="#install">
            安装
          </a>
        </div>
      </div>
      <span className="topbar-line" aria-hidden="true" />
    </header>
  )
}
