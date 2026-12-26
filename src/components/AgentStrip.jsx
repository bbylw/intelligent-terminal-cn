import { AGENTS, LINKS } from '../data.js'

export default function AgentStrip() {
  return (
    <section className="strip" aria-label="支持的智能体">
      <div className="container strip-inner">
        <p className="strip-label">
          <span className="strip-dot" aria-hidden="true" />
          首次启动自动检测
        </p>
        <ul className="strip-list">
          {AGENTS.map(agent => (
            <li key={agent.name}>
              <span aria-hidden="true">▸</span>
              {agent.name}
              {agent.note && <em>{agent.note}</em>}
            </li>
          ))}
        </ul>
        <p className="strip-note">
          没检测到你的智能体？把它的 ACP 命令加进设置，<a href={LINKS.faq} target="_blank" rel="noreferrer">查看 FAQ</a>。
        </p>
      </div>
    </section>
  )
}
