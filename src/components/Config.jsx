import Section from './Section.jsx'
import { Key } from './Rich.jsx'
import { SETTINGS, COMMANDS, BYOK_ENV, LINKS } from '../data.js'

const NOTES = [
  {
    title: '按配置文件固定智能体',
    body: '在设置里打开一个配置文件（例如 PowerShell 或 Ubuntu），就能指定它的面板使用哪个智能体。WSL 配置文件的选择列表还包含装在发行版内部的智能体，未配置的配置文件继续跟随全局设置。',
  },
  {
    title: '原生智能体配置文件',
    body: '装在 Windows 上的智能体 CLI 也会作为独立配置文件出现在新建标签页的下拉里，带自己的图标，直接进原生交互界面。工作目录、外观与智能体选项在配置文件编辑器里改；默认分屏目标由 settings.json 的 defaultSplitProfile 决定。',
    link: ['原生智能体配置文件', LINKS.agentProfiles],
  },
  {
    title: 'Google Antigravity',
    body: '智能体面板在 Windows 与 WSL 中都支持 Antigravity。只要选中的来源里装了 agy CLI，连接或加载模型时终端会自动下载并准备好对应的 ACP 服务；也可以手动安装。',
    link: ['安装依赖说明', LINKS.deps],
  },
]

export default function Config() {
  return (
    <Section
      id="config"
      index="07"
      kicker="CONFIGURATION"
      title="设置 > 智能体，一处收口"
      lead="面板与命令面板各自持有智能体选择，其余集中在这里。所有按键绑定都可以改。"
      tone="raised"
    >
      <div className="config-grid">
        <div className="config-col">
          <h3 className="sub-title">设置项</h3>
          <dl className="settings">
            {SETTINGS.map(setting => (
              <div className="setting reveal" key={setting.name}>
                <dt className="setting-name">
                  {setting.name}
                  {setting.keys && (
                    <span className="setting-keys">
                      {setting.keys.map(key => (
                        <Key combo={key} key={key} />
                      ))}
                    </span>
                  )}
                </dt>
                <dd className="setting-desc">{setting.desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="config-col">
          <h3 className="sub-title">斜杠命令</h3>
          <p className="sub-note">
            在智能体面板里输入 <code className="inline-code">/</code> 可查看可用命令，
            <code className="inline-code">/help</code> 随时列出全部。
          </p>
          <dl className="commands">
            {COMMANDS.map(([cmd, desc]) => (
              <div className="command reveal" key={cmd}>
                <dt>
                  <code className="command-code">{cmd}</code>
                </dt>
                <dd className="command-desc">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="byok reveal">
        <div className="byok-copy">
          <h3 className="sub-title">自定义提供方（BYOK）</h3>
          <p>
            让智能体跑在你自己的模型服务上：任何兼容 OpenAI Chat Completions 的端点都行。
            {'在 设置 > 智能体 > 智能体面板 里展开「自定义端点或本地模型」，'}
            添加 Base URL 与 Model ID（无密钥服务可留空 API key），保存后在面板里用{' '}
            <code className="inline-code">/model</code> 选带 <b>(BYOK)</b> 标记的模型。
          </p>
          <p className="byok-fine">
            密钥存放在 Windows 凭据管理器；GitHub Copilot 与 OpenCode 读取这个共享设置，其余智能体的本地模型支持取决于它自己的配置。
          </p>
        </div>
        <dl className="byok-code">
          {BYOK_ENV.map(([key, value]) => (
            <div className="byok-row" key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="notes notes--3">
        {NOTES.map(note => (
          <article className="note-card reveal" key={note.title}>
            <h3>{note.title}</h3>
            <p>{note.body}</p>
            {note.link && (
              <a className="link" href={note.link[1]} target="_blank" rel="noreferrer">
                {note.link[0]}
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
