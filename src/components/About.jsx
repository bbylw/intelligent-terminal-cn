import Section from './Section.jsx'
import { LINKS } from '../data.js'

const ITEMS = [
  [
    '熟悉的终端',
    <>
      它是 <a href={LINKS.terminalRepo} target="_blank" rel="noreferrer">Windows Terminal</a>{' '}
      的实验性分支。标签页、配置文件、主题、设置、shell 以及键盘快捷键，都按你熟悉的方式工作。
    </>,
  ],
  [
    '原生智能体集成',
    <>
      内置原生智能体集成，兼容任何符合{' '}
      <a href={LINKS.acp} target="_blank" rel="noreferrer">Agent Client Protocol (ACP)</a>{' '}
      协议的智能体命令行工具。你只需要在电脑上安装自己喜欢的智能体 CLI 即可。
    </>,
  ],
  [
    '开箱即用',
    <>
      如果你还没有心仪的智能体，Intelligent Terminal 会帮你自动检测并配置{' '}
      <a href={LINKS.copilotCli} target="_blank" rel="noreferrer">GitHub Copilot CLI</a>，
      登录一次即可开始使用。
    </>,
  ],
]

export default function About() {
  return (
    <Section
      id="about"
      index="01 / 简介"
      title="什么是 Intelligent Terminal？"
      lead={
        <>
          一个分支，两种能力：完整的 Windows Terminal 体验 + 原生智能体层。
          欲了解更多背景，请阅读<a href={LINKS.blog} target="_blank" rel="noreferrer">官方发布博客</a>。
        </>
      }
    >
      <div className="rows reveal">
        {ITEMS.map(([title, desc], i) => (
          <div className="row-item" key={title}>
            <span className="row-num">/{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
