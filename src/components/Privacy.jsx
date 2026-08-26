import Section from './Section.jsx'
import { PRIVACY_ROUTING, LINKS } from '../data.js'

export default function Privacy() {
  return (
    <Section
      id="privacy"
      index="07 / 数据与隐私"
      title="一个本地传输层"
      lead={
        <>
          Intelligent Terminal 通过 stdio/ACP 将你的提示和 shell 上下文传递给你选择的智能体 CLI。
          它自身<strong>不调用任何云 API</strong>，也不会持久化对话历史；不过诊断日志可能写入磁盘，
          遥测数据按下述方式发送。
        </>
      }
    >
      <div className="privacy-grid reveal">
        <div className="privacy-col">
          <h3>INBOUND / 流经终端的数据</h3>
          <ul className="check-list">
            <li>你的提示（在智能体面板或命令面板中输入的内容）</li>
            <li>shell 输出上下文（为提供上下文而共享给智能体的最近命令输出）</li>
            <li>基础环境元数据（shell 类型、操作系统版本）</li>
          </ul>
          <p className="privacy-note">
            <b>NOTE:</b> 所有内容仅保存在活动会话的内存中，并在会话结束时被丢弃。
          </p>
        </div>
        <div className="privacy-div" aria-hidden="true" />
        <div className="privacy-col">
          <h3>CONTROL / 你拥有的控制方式</h3>
          <ul className="check-list">
            <li>随时在 设置 › 智能体 中选择你的智能体 CLI</li>
            <li>关闭自动错误检测，防止 shell 输出被自动检测</li>
            <li>代表你在 shell 中运行命令前，始终先征求你的同意</li>
          </ul>
          <p className="privacy-note">
            <b>NOTE:</b> 数据去向取决于你的智能体 CLI——选择智能体时，你也在选择数据去向。
          </p>
        </div>
      </div>

      <div className="spec reveal" style={{ marginBottom: 34 }}>
        <table>
          <thead>
            <tr>
              <th style={{ width: 240 }}>Agent CLI</th>
              <th style={{ width: 200 }}>Route</th>
              <th>Terms</th>
            </tr>
          </thead>
          <tbody>
            {PRIVACY_ROUTING.map(([cli, route, terms], i) => (
              <tr key={cli}>
                <td>
                  {i === 0 ? (
                    <a href={LINKS.copilotCli} target="_blank" rel="noreferrer">
                      {cli}
                    </a>
                  ) : (
                    cli
                  )}
                </td>
                <td>{route}</td>
                <td>
                  {i === 0 ? (
                    <>
                      参阅 <a href={LINKS.trustCenter} target="_blank" rel="noreferrer">GitHub Copilot 信任中心</a>。
                      {terms}
                    </>
                  ) : (
                    terms
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="callout reveal">
        <span className="callout-label">PRIVACY / 遥测说明</span>
        终端无法为第三方智能体 CLI 提供数据保护保证，使用前请查阅你的智能体供应商隐私政策。
        关于负责任地使用 GitHub Copilot，参见{' '}
        <a href={LINKS.responsibleUse} target="_blank" rel="noreferrer">官方指引</a>。
        Intelligent Terminal 仅收集使用情况数据并发送给 Microsoft 以改进产品与服务，详见{' '}
        <a href={LINKS.privacyStatement} target="_blank" rel="noreferrer">隐私声明</a>与{' '}
        <a href={LINKS.privacyMd} target="_blank" rel="noreferrer">PRIVACY.md</a>（含禁用遥测说明）。
      </div>
    </Section>
  )
}
