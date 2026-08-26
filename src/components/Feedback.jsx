import Section from './Section.jsx'
import { LINKS } from '../data.js'

export default function Feedback() {
  return (
    <Section
      id="feedback"
      index="08 / 反馈"
      title="与社区一起迭代"
      lead={
        <>
          Intelligent Terminal 目前处于实验阶段，作为独立应用安装在你现有的 Windows Terminal
          旁边——如果不希望终端中包含智能体，对你而言一切照旧。如果你有功能请求或发现了 bug，请在
          GitHub 上<a href={LINKS.issues} target="_blank" rel="noreferrer">提交 issue</a>。
        </>
      }
    >
      <div className="feedback-grid reveal">
        <div className="log-term">
          <div className="term-bar">
            <span className="term-dot on" />
            <span className="term-dot" />
            <span className="term-dot" />
            <span className="term-title">COLLECT LOGS / 收集诊断日志</span>
          </div>
          <ol>
            <li>
              <span>
                使用 <kbd>Ctrl+Shift+P</kbd> 打开命令面板
              </span>
            </li>
            <li>
              <span>搜索「Report a bug (collect logs)」（报告 bug（收集日志））</span>
            </li>
            <li>
              <span>生成包含错误日志的 ZIP 文件，并在文件资源管理器中打开</span>
            </li>
            <li>
              <span>将该 ZIP 附加到 issue，以便结合完整上下文进行调查</span>
            </li>
          </ol>
        </div>
        <div className="feedback-text">
          <div>
            <h3>构建代码</h3>
            <p>
              构建 Intelligent Terminal 与构建 Windows Terminal 相同。先决条件、构建说明和调试步骤请参阅{' '}
              <a href={`${LINKS.terminalRepo}#developer-guidance`} target="_blank" rel="noreferrer">
                Windows Terminal 的开发者指南
              </a>
              ；本地开发/构建见{' '}
              <a href={LINKS.localDev} target="_blank" rel="noreferrer">quick-start-local-dev</a>。
            </p>
          </div>
          <div>
            <h3>贡献</h3>
            <p>
              在开始某项功能/修复之前，请阅读并遵循{' '}
              <a href={LINKS.contributing} target="_blank" rel="noreferrer">Windows Terminal 贡献者指南</a>
              ——贡献流程是相同的。我们很高兴与你——我们出色的社区——并肩协作。
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
