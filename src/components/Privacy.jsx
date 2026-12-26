import Section from './Section.jsx'
import { PRIVACY_FLOW, PRIVACY_DATA, PRIVACY_ROUTING, PRIVACY_CONTROLS, LINKS } from '../data.js'

export default function Privacy() {
  return (
    <Section
      id="privacy"
      index="08"
      kicker="DATA & PRIVACY"
      title="只做本地传输层"
      lead={
        <>
          提示与 shell 上下文经 stdio/ACP 交给你选的智能体 CLI。终端自身<strong>不调用任何云 API</strong>，
          也不保存对话历史；诊断日志可能落盘，遥测按下述方式上报。
        </>
      }
    >
      <ol className="flow reveal">
        {PRIVACY_FLOW.map((node, i) => (
          <li
            className={`flow-node${node.local ? ' flow-node--local' : ''}`}
            key={node.id}
            data-last={i === PRIVACY_FLOW.length - 1 ? 'true' : undefined}
          >
            <span className="flow-id">{node.id}</span>
            <strong className="flow-label">{node.label}</strong>
            <span className="flow-note">{node.note}</span>
          </li>
        ))}
      </ol>

      <div className="privacy-grid">
        <div className="privacy-col reveal">
          <h3 className="sub-title">流经终端的数据</h3>
          <ul className="ticks">
            {PRIVACY_DATA.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="fineprint">只在活动会话的内存里，会话结束即丢弃。</p>
        </div>

        <div className="privacy-col reveal">
          <h3 className="sub-title">你能控制的部分</h3>
          <ul className="ticks">
            {PRIVACY_CONTROLS.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="fineprint">选择智能体，等于选择数据去向。</p>
        </div>
      </div>

      <div className="routing">
        {PRIVACY_ROUTING.map(row => (
          <article className="routing-row reveal" key={row.cli}>
            <h3 className="routing-cli">{row.cli}</h3>
            <p className="routing-route">{row.route}</p>
            <p className="routing-terms">
              {row.terms}
              {row.link && (
                <>
                  {' '}
                  <a className="link" href={row.link[1]} target="_blank" rel="noreferrer">
                    {row.link[0]}
                  </a>
                </>
              )}
            </p>
          </article>
        ))}
      </div>

      <div className="note reveal">
        <p className="note-label">遥测</p>
        <p>
          终端无法为第三方智能体 CLI 提供数据保护保证，使用前请查阅对应供应商的隐私政策。
          负责任地使用 GitHub Copilot 的说明见{' '}
          <a href={LINKS.responsibleUse} target="_blank" rel="noreferrer">官方指引</a>。
          Intelligent Terminal 只收集使用情况数据并发送给 Microsoft 以改进产品与服务，
          详见<a href={LINKS.privacyStatement} target="_blank" rel="noreferrer">隐私声明</a>与{' '}
          <a href={LINKS.privacyMd} target="_blank" rel="noreferrer">PRIVACY.md</a>（含关闭遥测的说明）。
        </p>
      </div>
    </Section>
  )
}
