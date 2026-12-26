import { LINKS, VERSION } from '../data.js'
import CommandBar from './CommandBar.jsx'

const WINGET = 'winget install --id Microsoft.IntelligentTerminal -e'

function TerminalMock() {
  return (
    <div className="mock">
      <div className="mock-bar">
        <span className="mock-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mock-tabs" aria-hidden="true">
          <b>PowerShell</b>
          <span>Ubuntu</span>
          <span>copilot</span>
        </span>
        <span className="mock-bar-title" aria-hidden="true">
          Intelligent Terminal
        </span>
      </div>

      <div className="mock-body" aria-hidden="true">
        <p className="mock-line">
          <span className="mock-ps">PS</span>
          <span className="mock-path">D:\demo</span>
          <span className="mock-sep">›</span>
          <span className="mock-typed">npm run build</span>
          <span className="mock-caret" />
        </p>
        <p className="mock-line mock-line--err">
          <span className="mock-x">✕</span> Error: Cannot find module &apos;vite&apos;
        </p>

        <div className="mock-agent">
          <p className="mock-agent-head">
            <span className="mock-agent-tag">AGENT</span>
            已捕获失败命令 · 退出码 1
          </p>
          <p className="mock-agent-copy">
            依赖还没装。先安装依赖再重新构建，我可以放到后台标签页里跑。
          </p>
          <pre className="mock-agent-code">bun install &amp;&amp; bun run build</pre>
          <p className="mock-agent-actions">
            <span className="mock-chip mock-chip--solid">运行</span>
            <span className="mock-chip">复制</span>
            <span className="mock-chip">关掉</span>
          </p>
        </div>
      </div>

      <div className="mock-status">
        <span className="mock-status-left" aria-hidden="true">
          <span className="mock-status-dot" />
          AGENT
        </span>
        <span className="mock-status-warn" aria-hidden="true">
          ! ERROR
        </span>
        <span className="mock-status-right" aria-hidden="true">
          12.4K / 200K
        </span>
      </div>

      <p className="sr-only">
        示意图：在终端里运行构建命令失败，智能体面板随即读取错误上下文，给出修复命令，并等待你选择运行或复制。
      </p>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            Windows Terminal 实验性分支
            <span className="hero-badge-sep" aria-hidden="true" />
            <span className="hero-badge-ver">v{VERSION}</span>
          </p>

          <h1 className="hero-title">
            终端之内
            <br />
            <span className="hero-title-hl">多了一层智能体</span>
          </h1>

          <p className="hero-sub">
            <strong>Intelligent Terminal</strong>{' '}
            把 ACP 智能体直接装进 Windows Terminal 的窗口。标签页、配置文件、主题、shell 与快捷键照旧，
            命令输出不必再复制粘贴到别处。
          </p>

          <div className="hero-cta">
            <a className="btn btn-primary" href={LINKS.store} target="_blank" rel="noreferrer">
              从 Microsoft Store 安装
            </a>
            <a className="btn btn-ghost" href={LINKS.releases} target="_blank" rel="noreferrer">
              下载安装包
            </a>
          </div>

          <CommandBar command={WINGET} label="复制 WinGet 安装命令" />

          <ul className="hero-facts">
            <li>Windows 10 2004（19041）及以上</li>
            <li>任意 ACP 兼容智能体 CLI</li>
            <li>本地传输层，不持久化对话</li>
          </ul>
        </div>

        <TerminalMock />
      </div>
    </section>
  )
}
