import Section from './Section.jsx'
import CommandBar from './CommandBar.jsx'
import { INSTALL, LINKS } from '../data.js'

const WINGET = 'winget install --id Microsoft.IntelligentTerminal -e'

export default function Install() {
  return (
    <Section
      id="install"
      index="03"
      kicker="INSTALL"
      title="装在 Windows Terminal 旁边"
      lead={
        <>
          需要 Windows 10 2004（19041）或更高版本，以及一个受支持的智能体 CLI。
          <a href={LINKS.copilotCli} target="_blank" rel="noreferrer">GitHub Copilot</a>{' '}
          是默认选择；账号、订阅与 API key 取决于你的智能体与模型提供方。
        </>
      }
    >
      <div className="methods">
        {INSTALL.map(row => (
          <article className="method reveal" key={row.id}>
            <p className="method-id">{row.id}</p>
            <h3 className="method-title">
              {row.title}
              {row.tag && <span className="tag">{row.tag}</span>}
            </h3>
            <p className="method-body">{row.body}</p>
            <a className="link" href={row.link[1]} target="_blank" rel="noreferrer">
              {row.link[0]}
            </a>
          </article>
        ))}
      </div>

      <CommandBar command={WINGET} label="复制 WinGet 安装命令" />
    </Section>
  )
}
