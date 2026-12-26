import Section from './Section.jsx'
import { Rich } from './Rich.jsx'
import { LOG_STEPS, LINKS } from '../data.js'

export default function Feedback() {
  return (
    <Section
      id="feedback"
      index="09"
      kicker="FEEDBACK"
      title="实验阶段，一起迭代"
      lead="它作为独立应用装在现有 Windows Terminal 旁边：不想要终端里的智能体，一切照旧。功能请求或 bug 都走 issue。"
    >
      <div className="feedback">
        <div className="logpanel reveal">
          <div className="logpanel-bar">
            <span className="logpanel-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            收集诊断日志
          </div>
          <ol className="logpanel-steps">
            {LOG_STEPS.map((parts, i) => (
              <li key={i}>
                <span className="logpanel-text">
                  <Rich parts={parts} />
                </span>
              </li>
            ))}
          </ol>
          <img
            className="logpanel-shot"
            src={`${import.meta.env.BASE_URL}img/intelligent-terminal-collect-logs.webp`}
            alt="命令面板中显示 Report a bug (collect logs) 命令"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="feedback-copy">
          <div className="feedback-item reveal">
            <h3>构建代码</h3>
            <p>
              与构建 Windows Terminal 相同。先决条件、构建步骤与调试方式见{' '}
              <a href={LINKS.terminalDevGuidance} target="_blank" rel="noreferrer">
                Windows Terminal 开发者指南
              </a>
              ；本仓库的本地开发见{' '}
              <a href={LINKS.localDev} target="_blank" rel="noreferrer">quick-start-local-dev</a>。
            </p>
          </div>
          <div className="feedback-item reveal">
            <h3>参与贡献</h3>
            <p>
              动手改功能或修复之前，先读{' '}
              <a href={LINKS.contributing} target="_blank" rel="noreferrer">Windows Terminal 贡献者指南</a>
              ——流程一致。也欢迎先在 issue 里对一下思路。
            </p>
          </div>
          <div className="feedback-cta">
            <a className="btn btn-primary" href={LINKS.issues} target="_blank" rel="noreferrer">
              提交 issue
            </a>
            <a className="btn btn-ghost" href={LINKS.faq} target="_blank" rel="noreferrer">
              阅读 FAQ
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
