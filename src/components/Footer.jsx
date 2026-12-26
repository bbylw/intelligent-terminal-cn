import { FOOTER_COLS, LINKS, VERSION } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-word" aria-hidden="true">
          Intelligent<b>_</b>Terminal
        </p>

        <div className="footer-grid">
          <div className="footer-about">
            <p>
              Windows Terminal 的实验性分支，内置原生智能体集成。ACP 智能体在你的窗口里读上下文、给建议，
              执行与否始终由你决定。
            </p>
            <p className="footer-meta">
              v{VERSION} · React · Vite · Bun
            </p>
          </div>

          {FOOTER_COLS.map(col => (
            <nav className="footer-col" key={col.title} aria-label={col.title}>
              <h2 className="footer-col-title">{col.title}</h2>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© 2026 Intelligent Terminal</p>
          <p>
            Microsoft 商标与标志的授权使用须遵循{' '}
            <a href={LINKS.trademarks} target="_blank" rel="noreferrer">Microsoft 商标与品牌指南</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
