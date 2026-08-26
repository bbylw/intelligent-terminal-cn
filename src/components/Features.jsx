import Section from './Section.jsx'
import { IMAGES, COMMANDS } from '../data.js'

function FeatureRow({ id, img, alt, title, children, keys, flip }) {
  return (
    <div className={`feature-row reveal${flip ? ' flip' : ''}`}>
      <div className="feature-media">
        <img src={img} alt={alt} loading="lazy" />
      </div>
      <div className="feature-text">
        <span className="feature-label">{id}</span>
        <h3>{title}</h3>
        {children}
        {keys && (
          <div className="feature-keys">
            {keys.map(([combo, label]) => (
              <span className="fk" key={combo}>
                <kbd>{combo}</kbd> {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Features() {
  return (
    <Section
      id="features"
      index="06 / 功能"
      title="为智能体时代打造的终端"
      lead="从状态栏到命令面板，每一个细节都让你与 AI 智能体之间始终不超过一次点击的距离——同时绝不替你做决定。"
      tint
    >
      <FeatureRow
        id="F.01 — STATUS BAR"
        img={IMAGES.statusBar}
        alt="终端窗口底部智能体状态栏的截图"
        title="智能体状态栏"
        keys={[
          ['Ctrl+Shift+.', '切换面板'],
          ['Ctrl+Alt+.', '错误检测'],
          ['Ctrl+Shift+/', '会话管理'],
        ]}
      >
        <p>
          状态栏位于窗口底部：左侧是智能体面板切换按钮和错误检测图标（检测到可修复的错误时会亮起），
          右侧是打开会话管理的入口。它是一个常驻、极简的控制区域，还可以在你工作时显示当前的 token
          用量与成本（可在设置中开关）。
        </p>
      </FeatureRow>

      <FeatureRow
        id="F.02 — AGENT PANE"
        img={IMAGES.agentPane}
        alt="展示开发对话过程的智能体面板截图"
        title="智能体面板"
        keys={[
          ['Ctrl+Shift+.', '切换'],
          ['Ctrl+Shift+I', '切换焦点'],
          ['Alt+V', '粘贴图片'],
        ]}
        flip
      >
        <p>
          一个具有上下文感知能力的停靠式面板，运行你选择的智能体 CLI，能感知所有 shell
          （PowerShell、Bash/WSL）的输出上下文。如果任务复杂，它会在新标签页中启动后台任务，
          保持你的活动 shell 专注。当智能体建议 shell 命令时，由你选择「运行」或「复制」，绝不自动执行。
        </p>
        <p>
          面板支持鼠标滚动、拖拽选择、双击选词、三击选行；输入框中按 <kbd>Up</kbd> / <kbd>Down</kbd>{' '}
          可回溯最近的提示。
        </p>
      </FeatureRow>

      <FeatureRow
        id="F.03 — FOCUS"
        img={IMAGES.agentFocus}
        alt="展示多个面板且带有焦点的智能体面板截图"
        title="多面板与焦点指示"
      >
        <p>
          可同时开启多个智能体面板并行工作，被「聚焦」的面板上会出现一个小小的 Agent
          指示标记，让你随时清楚当前输入将发送给哪一个智能体。
        </p>
      </FeatureRow>

      <FeatureRow
        id="F.04 — SESSIONS"
        img={IMAGES.management}
        alt="展示活动智能体与过往会话的智能体管理面板截图"
        title="智能体管理"
        keys={[['Ctrl+Shift+/', '打开管理']]}
        flip
      >
        <p>
          查看所有活动的智能体、它们的状态以及过往会话。从你离开的地方继续工作流，
          或查看一个长时间运行的任务。
        </p>
      </FeatureRow>

      <FeatureRow
        id="F.05 — ERROR DETECTION"
        img={IMAGES.errorDetection}
        alt="自动错误检测并给出修复建议的截图"
        title="错误检测"
        keys={[['Ctrl+Alt+.', '带错误上下文打开面板']]}
      >
        <p>
          命令执行失败时，状态栏会出现指示标记。点击它即可打开智能体面板并自动加载错误上下文——
          智能体会解释发生了什么，并建议或运行修复方案。可配置为仅自动检测错误，或同时自动建议修复；
          也可随时在面板中用 <code>/fix</code> 手动触发。
        </p>
      </FeatureRow>

      <FeatureRow
        id="F.06 — COMMAND PALETTE"
        img={IMAGES.palette}
        alt="带有智能体提示的命令面板截图"
        title="命令面板"
        keys={[['Alt+Shift+/', '直接进入提示模式']]}
        flip
      >
        <p>
          在命令面板中输入 <code>?</code> 再加上你的提示，即可启动一个智能体任务：Intelligent
          Terminal 会注入来自活动面板的上下文，并在后台标签页中启动智能体。
        </p>
      </FeatureRow>

      <div className="panel reveal">
        <div className="panel-bar">
          <i>▸</i> SLASH COMMANDS / 斜杠命令
        </div>
        <div className="panel-body">
          <p>
            在智能体面板内输入 <code>/</code> 即可查看可用命令；随时输入 <code>/help</code>{' '}
            显示命令列表。
          </p>
          <div className="spec">
            <table>
              <tbody>
                {COMMANDS.map(([cmd, desc]) => (
                  <tr key={cmd}>
                    <td>
                      <span className="cmd">{cmd}</span>
                    </td>
                    <td>{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="panel reveal">
        <div className="panel-bar">
          <i>▸</i> BYOK / 自定义提供方
        </div>
        <div className="panel-body">
          <p>
            让你的智能体运行在自己的提供方或本机模型上。BYOK 通过 GitHub Copilot 和 OpenCode
            使用 OpenAI 兼容的 Chat Completions 端点提供支持：在智能体设置中添加一个提供方（Base
            URL、Model ID 以及可选的 API key），然后在模型选择器中选取它（显示为{' '}
            <code>modelId (BYOK)</code>）。API key 存储在 Windows 凭据管理器中；本地的 Ollama
            无需密钥也能工作：
          </p>
          <div className="byok-code">
            <span className="k">Base URL</span> <b>http://localhost:11434/v1</b>
            <br />
            <span className="k">Model ID</span> <i>&lt;你的本地模型&gt;</i>
            <br />
            <span className="k">API key</span> <i>&lt;可选&gt;</i>
          </div>
        </div>
      </div>
    </Section>
  )
}
