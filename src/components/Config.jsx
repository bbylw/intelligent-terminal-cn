import Section from './Section.jsx'
import { SETTINGS } from '../data.js'

export default function Config() {
  return (
    <Section
      id="config"
      index="05 / 配置"
      title="一切皆可配置"
      lead="所有选项都可以通过 Intelligent Terminal 设置中的「智能体（Agent）」选项进行配置。"
    >
      <div className="spec reveal">
        <table>
          <thead>
            <tr>
              <th style={{ width: 240 }}>Setting</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {SETTINGS.map(([name, desc]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="callout reveal">
        <span className="callout-label">PROFILE / 按配置文件固定智能体</span>
        在设置中打开一个配置文件（例如「PowerShell」或「Ubuntu」），即可设定该配置文件的智能体面板所使用的智能体。
        对于 WSL 配置文件，选择列表还会包含安装在发行版内部的智能体——一个 Ubuntu
        配置文件可以运行 Linux 侧的智能体。未配置的配置文件将继续使用全局智能体。
      </div>
    </Section>
  )
}
