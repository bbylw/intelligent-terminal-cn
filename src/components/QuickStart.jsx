import Section from './Section.jsx'
import { STEPS, LINKS } from '../data.js'

export default function QuickStart() {
  return (
    <Section
      id="start"
      index="04"
      kicker="GET STARTED"
      title="三步之后就有上下文了"
      lead="从第一次启动到让智能体读懂你的 shell，中间没有配置向导。"
    >
      <ol className="steps">
        {STEPS.map(step => (
          <li className="step reveal" key={step.id}>
            <span className="step-id" aria-hidden="true">
              {step.id}
            </span>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-body">{step.body}</p>
          </li>
        ))}
      </ol>

      <div className="note note--warn reveal">
        <p className="note-label">执行策略</p>
        <p>
          如果在 PowerShell 里看到 running scripts is disabled on this system 或{' '}
          <code className="inline-code">UnauthorizedAccess</code>，说明执行策略挡住了配置文件，
          终端无法初始化 shell 集成。运行：
        </p>
        <pre className="code">Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned</pre>
        <p>
          其他问题或依赖报错，见{' '}
          <a href={LINKS.deps} target="_blank" rel="noreferrer">installing-dependencies</a>。
        </p>
      </div>
    </Section>
  )
}
