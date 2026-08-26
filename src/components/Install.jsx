import Section from './Section.jsx'
import { WingetCard } from './Hero.jsx'
import { LINKS } from '../data.js'

export default function Install() {
  return (
    <Section
      id="install"
      index="02 / 安装"
      title="安装和运行 Intelligent Terminal"
      lead={
        <>
          需要 <strong>Windows 10 2004（19041）</strong>或更高版本，以及一个受支持的智能体 CLI
          及订阅。<a href={LINKS.copilotCli} target="_blank" rel="noreferrer">GitHub Copilot</a>{' '}
          是默认选择。
        </>
      }
    >
      <div className="install-rows reveal">
        <div className="install-row">
          <h3>
            Microsoft Store <span className="tag">推荐</span>
          </h3>
          <p>发布新版本时自动升级，始终保持最新。</p>
          <a className="install-link" href={LINKS.store} target="_blank" rel="noreferrer">
            打开商店 →
          </a>
        </div>
        <div className="install-row">
          <h3>WinGet</h3>
          <p>通过 Microsoft.IntelligentTerminal 包下载并安装最新版本。</p>
          <a className="install-link" href="https://github.com/microsoft/winget-cli" target="_blank" rel="noreferrer">
            WINGET-CLI →
          </a>
        </div>
        <div className="install-row">
          <h3>App Installer</h3>
          <p>支持 x64、arm64、x86 三种架构，从 GitHub Releases 获取。</p>
          <a className="install-link" href={LINKS.releases} target="_blank" rel="noreferrer">
            RELEASES →
          </a>
        </div>
      </div>
      <WingetCard />
    </Section>
  )
}
