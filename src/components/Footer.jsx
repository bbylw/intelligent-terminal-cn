import { LINKS } from '../data.js'

const COLS = [
  {
    title: 'RESOURCES',
    links: [
      ['GitHub 代码仓库', LINKS.repo],
      ['发布博客文章', LINKS.blog],
      ['常见问题（FAQ）', LINKS.faq],
      ['Agent Client Protocol', LINKS.acp],
      ['GitHub Copilot CLI', LINKS.copilotCli],
    ],
  },
  {
    title: 'CONTRIBUTE',
    links: [
      ['提交 Issue', LINKS.issues],
      ['贡献者指南', LINKS.contributing],
      ['本地开发指南', LINKS.localDev],
    ],
  },
  {
    title: 'LEGAL',
    links: [
      ['行为准则', LINKS.coc],
      ['行为准则 FAQ', LINKS.cocFaq],
      ['安全 SECURITY.md', LINKS.security],
      ['隐私声明', LINKS.privacyStatement],
      ['商标与品牌指南', LINKS.trademarks],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-word" aria-hidden="true">
          INTELLIGENT<b>_</b>TERMINAL
        </div>
        <div className="footer-grid">
          <div className="footer-col">
            <h4>ABOUT</h4>
            <p className="footer-desc">
              Windows Terminal 的实验性分支，内置原生智能体集成。本站为基于官方 README
              整理的中文介绍页面，非 Microsoft 官方网站，一切以{' '}
              <a href={LINKS.repo} target="_blank" rel="noreferrer">官方仓库</a>为准。
            </p>
          </div>
          {COLS.map(col => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 — REACT + VITE + BUN</span>
          <span>MICROSOFT 商标与标志的授权使用须遵循 Microsoft 商标与品牌指南</span>
        </div>
      </div>
    </footer>
  )
}
