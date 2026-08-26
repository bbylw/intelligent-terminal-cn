export const LINKS = {
  repo: 'https://github.com/microsoft/intelligent-terminal',
  store: 'https://apps.microsoft.com/detail/9NMQC2SSJX24',
  releases: 'https://github.com/microsoft/intelligent-terminal/releases/latest',
  blog: 'https://devblogs.microsoft.com/commandline/announcing-intelligent-terminal-version-0-1/',
  acp: 'https://agentclientprotocol.com/get-started/agents',
  copilotCli: 'https://github.com/features/copilot/cli/',
  faq: 'https://github.com/microsoft/intelligent-terminal/blob/main/doc/faq.md',
  deps: 'https://github.com/microsoft/intelligent-terminal/blob/main/doc/installing-dependencies.md',
  issues: 'https://github.com/microsoft/intelligent-terminal/issues',
  contributing: 'https://github.com/microsoft/terminal/blob/main/CONTRIBUTING.md',
  localDev: 'https://github.com/microsoft/intelligent-terminal/blob/main/doc/quick-start-local-dev.md',
  coc: 'https://opensource.microsoft.com/codeofconduct/',
  cocFaq: 'https://opensource.microsoft.com/codeofconduct/faq/',
  security: 'https://github.com/microsoft/intelligent-terminal/blob/main/SECURITY.md',
  privacyMd: 'https://github.com/microsoft/intelligent-terminal/blob/main/PRIVACY.md',
  privacyStatement: 'https://go.microsoft.com/fwlink/?LinkID=824704',
  trustCenter: 'https://resources.github.com/copilot-trust-center/',
  responsibleUse: 'https://docs.github.com/en/copilot/responsible-use/copilot-in-windows-terminal',
  trademarks: 'https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks/usage/general',
  terminalRepo: 'https://github.com/microsoft/terminal',
}

const IMG = 'https://raw.githubusercontent.com/microsoft/intelligent-terminal/main/images'

export const IMAGES = {
  logo: `${IMG}/intelligent-terminal-logo.png`,
  statusBar: `${IMG}/intelligent-terminal-status-bar.png`,
  agentPane: `${IMG}/intelligent-terminal-agent-pane.png`,
  agentFocus: `${IMG}/intelligent-terminal-agent-focus.png`,
  management: `${IMG}/intelligent-terminal-agent-management.png`,
  errorDetection: `${IMG}/intelligent-terminal-error-detection.png`,
  palette: `${IMG}/intelligent-terminal-command-palette.png`,
}

export const NAV = [
  ['#about', '简介'],
  ['#install', '安装'],
  ['#quickstart', '快速上手'],
  ['#shortcuts', '快捷键'],
  ['#config', '配置'],
  ['#features', '功能'],
  ['#privacy', '数据与隐私'],
  ['#feedback', '反馈'],
]

export const SHORTCUTS = [
  ['Ctrl+Shift+.', '切换智能体面板'],
  ['Ctrl+Shift+I', '在智能体面板与终端之间切换焦点'],
  ['Ctrl+Alt+.', '带错误上下文打开智能体面板'],
  ['Ctrl+Shift+/', '打开智能体管理'],
  ['Alt+Shift+/', '以提示模式打开命令面板'],
  ['Alt+Shift+B', '打开一个不带启动提示的交互式委托智能体标签页'],
  ['Alt+V', '将剪贴板中的图片粘贴到智能体面板'],
]

export const SETTINGS = [
  ['智能体与模型', '默认使用 GitHub Copilot，或任意 ACP 兼容的智能体 CLI（包括自定义或本地智能体）。可在智能体面板和命令面板中分别配置；每个面板也可以通过 /model 随时临时切换模型，在此修改全局设置会覆盖所有面板。'],
  ['自定义提供方（BYOK）', '通过 GitHub Copilot 或 OpenCode，使用 OpenAI 兼容的 Chat Completions 端点接入你自己的提供方凭据和模型。API key 存储在 Windows 凭据管理器中；Ollama 这类无密钥的本地端点同样受支持。'],
  ['面板位置', '上、下（默认）、左、右'],
  ['错误检测', '允许 Intelligent Terminal 自动检测命令执行失败'],
  ['错误建议', '允许 Intelligent Terminal 自动将检测到的错误发送给智能体以获取修复建议'],
  ['智能体会话跟踪（钩子）', '允许在会话管理界面中跟踪活动的智能体会话及其状态'],
  ['Token 用量显示', '在智能体状态栏中显示或隐藏 token 用量与成本'],
]

export const COMMANDS = [
  ['/agent [id]', '选择此标签页使用的智能体来源。在 WSL 面板中，选择列表包含安装在 Windows 上以及该面板所在 WSL 发行版中的智能体；绝不会列出其他发行版。'],
  ['/clear', '清空聊天回滚记录（保留当前会话）'],
  ['/fix [hint]', '诊断活动终端并建议修复方案；可附加一个可选提示来引导它（例如 /fix the path looks wrong）'],
  ['/help', '显示命令列表'],
  ['/model [id]', '选择此面板使用的模型；单独输入 /model 会打开选择器，直接带上 id 则立即切换'],
  ['/new', '开始一个全新的智能体会话（丢弃历史记录）'],
  ['/restart', '以干净的会话重启智能体'],
  ['/sessions', '打开智能体管理（等同于 Ctrl+Shift+/）'],
  ['/stop', '取消正在进行的提示'],
]

export const PRIVACY_ROUTING = [
  ['GitHub Copilot（默认）', 'GitHub 后端', '企业级保护措施（例如零数据保留）适用于符合条件的套餐。'],
  ['第三方或自定义智能体 CLI', '由智能体供应商决定', '受该供应商的条款约束，而非 Microsoft 或 GitHub 的协议。'],
]
