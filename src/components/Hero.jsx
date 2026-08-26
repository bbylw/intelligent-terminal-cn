import { useState } from 'react'
import { LINKS } from '../data.js'

const MARQUEE = ['GITHUB COPILOT', 'CLAUDE', 'CODEX', 'GEMINI', 'OPENCODE', 'ACP PROTOCOL', 'BYOK / OLLAMA', 'WSL', 'POWERSHELL']

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i}>
            {t} <i>//</i>
          </span>
        ))}
      </div>
    </div>
  )
}

function TerminalMockup() {
  return (
    <div className="term" aria-hidden="true">
      <div className="term-bar">
        <span className="term-dot on" />
        <span className="term-dot" />
        <span className="term-dot" />
        <span className="term-title">INTELLIGENT_TERMINAL — POWERSHELL</span>
      </div>
      <div className="term-body">
        <div className="tl">
          <span className="t-prompt">PS</span> <span className="t-path">D:\demo</span>
          <span className="t-prompt">&gt;</span>{' '}
          <span className="type-wrap">npm run build</span>
          <span className="caret" />
        </div>
        <div className="tl t-err t-appear">✘ Error: Cannot find module 'vite'</div>
        <div className="agent-card t-rise">
          <div className="agent-head">AGENT / 已检测到错误</div>
          <p>
            缺少项目依赖。运行以下命令安装后重新构建：
            <br />
            <code>bun install &amp;&amp; bun run build</code>
          </p>
          <div className="agent-actions">
            <span className="agent-btn primary">RUN ▸</span>
            <span className="agent-btn">COPY</span>
            <span className="agent-btn">IGNORE</span>
          </div>
        </div>
      </div>
      <div className="term-statusbar">
        <span>AGENT · CTRL+SHIFT+.</span>
        <span className="right">12.4K TOKENS</span>
      </div>
    </div>
  )
}

function WingetCard() {
  const [copied, setCopied] = useState(false)
  const cmd = 'winget install --id Microsoft.IntelligentTerminal -e'

  async function copy() {
    try {
      await navigator.clipboard.writeText(cmd)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = cmd
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="cmd-shell reveal">
      <span className="dollar">$</span>
      <code>{cmd}</code>
      <button className={`copy-btn${copied ? ' done' : ''}`} onClick={copy}>
        {copied ? '[ ✓ COPIED ]' : '[ COPY ]'}
      </button>
    </div>
  )
}

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <span className="hero-tag">
              <span className="pulse" />
              WINDOWS TERMINAL 实验性分支 · <b>V0.1</b>
            </span>
            <h1>
              终端，现在
              <br />
              内置<mark>智能体</mark>
            </h1>
            <p className="hero-sub">
              <strong>Intelligent Terminal</strong> 原生集成了 AI
              智能体：兼容任何符合 ACP 协议的智能体 CLI，同时保留你钟爱的一切——
              标签页、配置文件、主题、设置、shell 与快捷键，都按你熟悉的方式工作。
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={LINKS.store} target="_blank" rel="noreferrer">
                从 Microsoft Store 安装 ▸
              </a>
              <a className="btn btn-ghost" href={LINKS.releases} target="_blank" rel="noreferrer">
                直接下载
              </a>
            </div>
            <div className="hero-meta">
              <span>Windows 10 2004（19041）+</span>
              <span>兼容 ACP 协议智能体 CLI</span>
              <span>本地传输层，不持久化对话</span>
            </div>
          </div>
          <TerminalMockup />
        </div>
      </section>
      <Marquee />
    </>
  )
}

export { WingetCard }
