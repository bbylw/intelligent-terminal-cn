import Section from './Section.jsx'
import { LINKS } from '../data.js'

export default function QuickStart() {
  return (
    <Section
      id="quickstart"
      index="03 / 快速上手"
      title="三步开始使用"
      tint
    >
      <div className="steps reveal">
        <div className="step">
          <span className="step-num">STEP_01</span>
          <h3>首次启动时，选择你的智能体</h3>
          <p>
            Intelligent Terminal 会自动检测电脑上的多个 ACP 兼容智能体 CLI（Copilot / Claude /
            Codex / Gemini / OpenCode）。如果未检测到任何智能体，它会默认使用 GitHub Copilot CLI
            并通过 WinGet 为你安装。
          </p>
        </div>
        <div className="step">
          <span className="step-num">STEP_02</span>
          <h3>完成登录流程</h3>
          <p>
            智能体面板会引导你完成登录。对于 GitHub Copilot Enterprise，在登录提示处按{' '}
            <kbd>E</kbd> 并输入你的企业主机地址（例如 <code>your-org.ghe.com</code>）；
            系统会记住你上次使用的主机。
          </p>
        </div>
        <div className="step">
          <span className="step-num">STEP_03</span>
          <h3>开始提问，让智能体感知你的 shell</h3>
          <p>
            智能体能够感知你的 shell 输出，无需复制粘贴。面板不会在未经你明确批准的情况下执行命令：
            你可以选择运行它建议的命令、将其复制到 shell 自行运行，或直接忽略。
          </p>
        </div>
      </div>

      <div className="callout amber reveal">
        <span className="callout-label">TIP / 执行策略</span>
        如果在 PowerShell 中看到 “running scripts is disabled on this system” 或{' '}
        <code>UnauthorizedAccess</code> 错误，说明执行策略阻止了配置文件加载，导致无法初始化 shell
        集成。请运行：
        <pre>Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned</pre>
        如遇其他问题或依赖项错误，请参阅{' '}
        <a href={LINKS.deps} target="_blank" rel="noreferrer">installing-dependencies.md</a>。
      </div>
    </Section>
  )
}
