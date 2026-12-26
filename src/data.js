export const VERSION = '0.3.3491'

export const LINKS = {
  repo: 'https://github.com/microsoft/intelligent-terminal',
  store: 'https://apps.microsoft.com/detail/9NMQC2SSJX24',
  releases: 'https://github.com/microsoft/intelligent-terminal/releases/latest',
  blog: 'https://devblogs.microsoft.com/commandline/announcing-intelligent-terminal-version-0-1/',
  acp: 'https://agentclientprotocol.com/get-started/agents',
  copilotCli: 'https://github.com/features/copilot/cli/',
  faq: 'https://github.com/microsoft/intelligent-terminal/blob/main/doc/faq.md',
  localModels: 'https://github.com/microsoft/intelligent-terminal/blob/main/doc/local-models.md',
  liveStatus:
    'https://github.com/microsoft/intelligent-terminal/blob/main/doc/osc-7501-quickstart.md',
  agentProfiles:
    'https://github.com/microsoft/intelligent-terminal/blob/main/doc/agent-profiles.md',
  deps: 'https://github.com/microsoft/intelligent-terminal/blob/main/doc/installing-dependencies.md',
  issues: 'https://github.com/microsoft/intelligent-terminal/issues',
  contributing: 'https://github.com/microsoft/terminal/blob/main/CONTRIBUTING.md',
  localDev:
    'https://github.com/microsoft/intelligent-terminal/blob/main/doc/quick-start-local-dev.md',
  winget: 'https://github.com/microsoft/winget-cli',
  terminalRepo: 'https://github.com/microsoft/terminal',
  terminalDevGuidance: 'https://github.com/microsoft/terminal#developer-guidance',
  coc: 'https://opensource.microsoft.com/codeofconduct/',
  cocFaq: 'https://opensource.microsoft.com/codeofconduct/faq/',
  security: 'https://github.com/microsoft/intelligent-terminal/blob/main/SECURITY.md',
  privacyMd: 'https://github.com/microsoft/intelligent-terminal/blob/main/PRIVACY.md',
  privacyStatement: 'https://go.microsoft.com/fwlink/?LinkID=824704',
  trustCenter: 'https://resources.github.com/copilot-trust-center/',
  responsibleUse: 'https://docs.github.com/en/copilot/responsible-use/copilot-in-windows-terminal',
  trademarks:
    'https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks/usage/general',
}

const img = name => `${import.meta.env.BASE_URL}img/${name}.webp`

export const IMAGES = {
  sidebar: img('intelligent-terminal-sidebar'),
  statusBar: img('intelligent-terminal-status-bar'),
  agentPane: img('intelligent-terminal-agent-pane'),
  agentFocus: img('intelligent-terminal-agent-focus'),
  management: img('intelligent-terminal-agent-management'),
  errorDetection: img('intelligent-terminal-error-detection'),
  palette: img('intelligent-terminal-command-palette'),
  collectLogs: img('intelligent-terminal-collect-logs'),
}

export const NAV = [
  ['#about', '简介'],
  ['#workflow', '用法'],
  ['#install', '安装'],
  ['#start', '上手'],
  ['#features', '功能'],
  ['#shortcuts', '快捷键'],
  ['#config', '配置'],
  ['#privacy', '隐私'],
  ['#feedback', '反馈'],
]

export const AGENTS = [
  { name: 'GitHub Copilot', note: '默认' },
  { name: 'Claude Code' },
  { name: 'Codex' },
  { name: 'Gemini' },
  { name: 'OpenCode' },
  { name: 'Google Antigravity' },
]

// 文案里用 { href } 标记链接片段，由 Rich 组件渲染成 <a>
export const ABOUT = [
  {
    id: '/01',
    title: '熟悉的终端',
    body: [
      '它装在你现有的 ',
      { text: 'Windows Terminal', href: LINKS.terminalRepo },
      ' 旁边，而不是取代它。标签页、配置文件、主题、设置、shell 与键盘快捷键，全部按你熟悉的方式工作。',
    ],
  },
  {
    id: '/02',
    title: '原生智能体集成',
    body: [
      '兼容任何符合 ',
      { text: 'Agent Client Protocol（ACP）', href: LINKS.acp },
      ' 的智能体 CLI。六个智能体开箱可用，也可以把自己的 ACP 命令登记到设置里；未检测到的智能体，加一行命令即可。',
    ],
  },
  {
    id: '/03',
    title: '不用从零配置',
    body: [
      '首次启动会自动检测本机已有的智能体；一个都没找到时，用 ',
      { text: 'GitHub Copilot CLI', href: LINKS.copilotCli },
      ' 兜底并通过 WinGet 装好，登录一次就能开始。',
    ],
  },
]

export const WORKFLOW = [
  {
    id: '01',
    kicker: 'BRING YOUR OWN MODEL',
    title: '带上自己的模型',
    body: '把智能体指向本机运行的模型或你选定的托管端点，问一句命令为什么失败、顺手写段代码，都不必再把终端输出粘到别的窗口。',
    link: ['接入本地模型或端点', LINKS.localModels],
  },
  {
    id: '02',
    kicker: 'LIVE STATUS / OSC 7501',
    title: '不切标签页也知道进展',
    body: '任何会上报 OSC 7501 的 CLI，进度、提问、失败都会直接出现在侧边栏——包括自己搭的 Agent，不用注册、不用装钩子。',
    link: ['侧边栏里的实时状态', LINKS.liveStatus],
  },
  {
    id: '03',
    kicker: 'NO AGENT NEEDED',
    title: '自己的工具也能报到',
    body: '构建跑到第几步、导入是否成功、部署在等谁批准：让脚本自己往侧边栏写一行状态，全程不需要 AI。',
    link: ['给自己的工具加状态', `${LINKS.liveStatus}#show-live-status-from-your-own-tools`],
  },
]

export const INSTALL = [
  {
    id: 'STORE',
    title: 'Microsoft Store',
    tag: '推荐',
    body: '新版本发布后自动升级，始终停在最新构建。',
    link: ['在 Store 中安装', LINKS.store],
  },
  {
    id: 'WINGET',
    title: 'WinGet',
    tag: null,
    body: '一条命令装好最新版本，适合脚本化初始化环境。',
    link: ['了解 WinGet', LINKS.winget],
  },
  {
    id: 'APP INSTALLER',
    title: 'App Installer',
    tag: null,
    body: '提供 x64、arm64、x86 三种架构的安装包。',
    link: ['下载最新发布', LINKS.releases],
  },
]

export const STEPS = [
  {
    id: '01',
    title: '首次启动，选择智能体',
    body: 'Intelligent Terminal 会检测本机已安装的 ACP 智能体（Copilot / Claude / Codex / Gemini / OpenCode / Antigravity）。一个都没检测到时，默认使用 GitHub Copilot CLI 并通过 WinGet 自动安装。',
  },
  {
    id: '02',
    title: '登录，或接上自己的模型',
    body: '使用智能体自带的默认服务并完成登录，也可以直接连接本地模型或托管端点。GitHub Copilot Enterprise 用户可在登录提示处按 E 输入企业主机（例如 your-org.ghe.com），上次用过的主机会被记住。',
  },
  {
    id: '03',
    title: '提问，让智能体看见你的 shell',
    body: '智能体能读到 shell 输出，无需复制粘贴。当它建议一条命令时，由你决定运行、复制到 shell 里自己跑，还是关掉。',
  },
]

export const FEATURES = {
  primary: [
    {
      id: 'F.01',
      kicker: 'SIDEBAR',
      title: '侧边栏：标签页与智能体会话放在一处',
      image: IMAGES.sidebar,
      alt: '侧边栏显示终端标签页、智能体状态与最近智能体会话',
      keys: [
        ['Ctrl+Shift+S', '显示或隐藏'],
        ['Ctrl+Shift+G', '仅智能体过滤'],
      ],
      points: [
        '标签页：显示工作目录、Git 分支、智能体状态等元数据。',
        '仅智能体：一键收起普通标签，只留正在跑的智能体。',
        '搜索：同时查找打开的标签页与最近会话，包括被筛选隐藏的项。',
        '最近智能体会话：回到受支持的对话；折叠这一段不会关闭智能体，也不会删除会话。',
        '想回到顶部标签栏？右键任意标签页即可切换布局。',
      ],
    },
    {
      id: 'F.02',
      kicker: 'AGENT PANE',
      title: '智能体面板：上下文就摆在窗口里',
      image: IMAGES.agentPane,
      alt: '智能体面板中的一段开发对话',
      keys: [
        ['Ctrl+Shift+.', '切换面板'],
        ['Ctrl+Shift+I', '切换焦点'],
        ['Alt+V', '粘贴剪贴板图片'],
      ],
      points: [
        '停靠式面板，上下文覆盖你所有 shell（PowerShell、Bash/WSL）的输出。任务复杂时会在新标签页启动后台任务，活动 shell 不被打断。',
        '建议的命令不会自动执行：运行、复制还是关掉，由你选择。',
        'Alt+V 可直接把剪贴板里的截图、架构图或原型贴进对话（智能体是否处理图片取决于其自身能力）。',
        '面板内支持拖拽选择、双击选词、三击选行，Ctrl+C 复制；输入框里按 Up / Down 回溯最近的提示。',
      ],
      extra: {
        image: IMAGES.agentFocus,
        alt: '多个面板同时打开时，被聚焦的智能体面板上出现 Agent 指示',
        caption: '多个面板并行时，正在接收输入的智能体面板会亮起 Agent 标记。',
      },
    },
  ],
  grid: [
    {
      id: 'F.03',
      kicker: 'STATUS BAR',
      title: '智能体状态栏',
      image: IMAGES.statusBar,
      alt: '位于窗口底部的智能体状态栏',
      wide: true,
      body: '窗口底部的常驻控制区：左侧是面板开关与错误检测图标，可修复的错误会让它亮起；横向标签模式下右侧是会话入口，侧边栏模式下改用「最近智能体会话」。还能显示剩余上下文与会话花费。',
      keys: [
        ['Ctrl+Shift+.', '面板'],
        ['Ctrl+Alt+.', '错误'],
        ['Ctrl+Shift+/', '会话'],
      ],
    },
    {
      id: 'F.04',
      kicker: 'AGENT MANAGEMENT',
      title: '智能体管理',
      image: IMAGES.management,
      alt: '智能体管理面板列出活动智能体与过往会话',
      body: '横向标签模式下按 Ctrl+Shift+/ 或点会话图标，就能找到被跟踪的会话，包括其他窗口里的。侧边栏显示选项里打开「状态」，即可看到进度和等待输入的请求。',
      keys: [['Ctrl+Shift+/', '打开管理']],
    },
    {
      id: 'F.05',
      kicker: 'ERROR DETECTION',
      title: '错误检测',
      image: IMAGES.errorDetection,
      alt: '自动检测到错误并给出修复建议',
      body: '命令失败时状态栏亮起，点它或按 Ctrl+Alt+. 就会带着错误上下文打开面板。可以只在本地检测，也可以让它顺带建议修复；随时用 /fix 手动触发。',
      keys: [
        ['Ctrl+Alt+.', '带上下文打开'],
        ['/fix', '手动诊断'],
      ],
    },
    {
      id: 'F.06',
      kicker: 'COMMAND PALETTE',
      title: '命令面板',
      image: IMAGES.palette,
      alt: '命令面板中输入 ? 派发智能体任务',
      body: '在命令面板输入 ? 加上你的提示即可派发一个任务：终端会注入活动面板的上下文，并让智能体在后台标签页里开始工作。',
      keys: [['Alt+Shift+/', '提示模式']],
    },
  ],
}

export const SHORTCUT_GROUPS = [
  {
    title: '智能体面板',
    items: [
      ['Ctrl+Shift+.', '切换智能体面板'],
      ['Ctrl+Shift+I', '在面板与终端之间切换焦点'],
      ['Ctrl+Alt+.', '带错误上下文打开面板'],
      ['Alt+V', '把剪贴板中的图片粘贴进面板'],
      ['Alt+Shift+B', '打开不带启动提示的交互式委托标签页'],
      ['Alt+Shift+/', '以提示模式打开命令面板'],
    ],
  },
  {
    title: '侧边栏',
    items: [
      ['Ctrl+Shift+S', '显示或隐藏侧边栏'],
      ['Ctrl+Shift+G', '切换「仅智能体」过滤'],
    ],
  },
  {
    title: '会话与命令',
    items: [
      ['Ctrl+Shift+/', '打开智能体管理'],
      ['Ctrl+Shift+P', '打开命令面板'],
    ],
  },
]

export const SETTINGS = [
  {
    name: '智能体',
    desc: '选择智能体面板使用的智能体。GitHub Copilot 为默认项，也支持其他内置智能体与自定义 ACP 命令。',
    keys: ['/agent'],
  },
  {
    name: '模型',
    desc: '选择面板使用的模型；可以配置智能体提供的会话选项，也可以为当前面板选一个已添加的 BYOK 模型。',
    keys: ['/config', '/model'],
  },
  {
    name: '自定义端点或本地模型',
    desc: '把智能体面板接到你自己的模型服务（OpenAI 兼容的 Chat Completions 端点）。',
    keys: ['/model'],
  },
  {
    name: '面板位置',
    desc: '上、下（默认）、左、右。',
    keys: ['/move left|right|up|down'],
  },
  {
    name: '错误检测',
    desc: '关闭 / 检测错误（默认）/ 检测并修复错误。检测错误只在本机进行；检测并修复会把失败上下文发给智能体以获取建议。',
    keys: ['Ctrl+Alt+.', '/fix'],
  },
  {
    name: '会话',
    desc: '跟踪正在运行的智能体以及需要你处理的会话，默认开启。',
    keys: ['Ctrl+Shift+/', '/sessions'],
  },
  {
    name: 'Token 用量',
    desc: '智能体上报时，在状态栏显示剩余上下文与会话花费，默认开启。',
    keys: null,
  },
  {
    name: 'Markdown 格式',
    desc: '流式输出结束后统一格式化智能体回复，从历史里加载的回复同样处理，默认开启。',
    keys: null,
  },
  {
    name: '自动批准',
    desc: '让智能体以 CLI 提供的完整权限运行，默认关闭；是否可用取决于智能体与组织策略。终端操作卡片仍然需要你确认。',
    keys: null,
  },
  {
    name: '命令面板 > Agent CLI',
    desc: '选择命令面板委托任务与新建交互式委托标签页时使用的智能体。',
    keys: ['Alt+Shift+/', 'Alt+Shift+B'],
  },
]

export const COMMANDS = [
  ['/agent [id]', '选择此标签页使用的智能体来源。在 WSL 面板中，列表包含装在 Windows 上与该发行版内部的智能体，绝不会列出其他发行版。'],
  ['/clear', '清空聊天回滚记录，保留当前会话。'],
  ['/config', '用智能体暴露的选项配置当前会话。例如 GitHub Copilot 可以设置模式（agent / plan / autopilot）、模型、推理强度，以及使用工具前是否需要批准。'],
  ['/fix [hint]', '诊断活动终端并建议修复；可以附加提示来引导它，例如 /fix the path looks wrong。'],
  ['/help', '显示命令列表。'],
  ['/model [id]', '打开此面板的模型选择器；直接写 /model <id> 则立即切换。'],
  ['/move [position]', '只移动当前标签页的面板，不改全局设置、不影响其他标签页；可用 left|right|up|down 及 l/r/u/d 简写。'],
  ['/new', '开始一个全新的智能体会话，丢弃历史。'],
  ['/restart', '以干净的会话重启智能体。'],
  ['/sessions', '打开智能体管理，等同于 Ctrl+Shift+/。'],
  ['/stop', '取消正在进行的提示。'],
]

export const BYOK_ENV = [
  ['Base URL', 'http://localhost:11434/v1'],
  ['Model ID', 'qwen3.5:9b'],
  ['API key', '留空即可（本地无密钥服务）'],
]

export const PRIVACY_FLOW = [
  { id: '01', label: '你的提示', note: '面板与命令面板里输入的内容' },
  { id: '02', label: 'Intelligent Terminal', note: '本机进程，只做转发', local: true },
  { id: '03', label: '智能体 CLI', note: '你选择的智能体' },
  { id: '04', label: '模型提供方', note: '由智能体决定去向' },
]

export const PRIVACY_DATA = [
  '你的提示（在智能体面板或命令面板中输入的内容）',
  'shell 输出上下文（为提供上下文而共享的最近命令输出）',
  '基础环境元数据（shell 类型、操作系统版本）',
]

export const PRIVACY_ROUTING = [
  {
    cli: 'GitHub Copilot',
    route: 'GitHub 后端',
    terms: '按 GitHub Copilot 信任中心的说明执行；符合条件的套餐适用企业级保护（例如零数据保留）。',
    link: ['GitHub Copilot 信任中心', LINKS.trustCenter],
  },
  {
    cli: '自定义模型提供方',
    route: '你配置的端点',
    terms: '智能体把模型请求发给你填写的端点，请同时确认智能体与模型提供方的条款。',
    link: null,
  },
  {
    cli: '第三方或自定义智能体 CLI',
    route: '由智能体供应商决定',
    terms: '受该供应商条款约束，而不是 Microsoft 或 GitHub 的协议。',
    link: null,
  },
]

export const PRIVACY_CONTROLS = [
  '随时在 设置 > 智能体 里更换智能体 CLI',
  '关闭自动错误检测，shell 输出就不会被自动分析',
  '操作卡片执行前一定先征求你的确认；智能体自带的工具遵循它自己的权限设置',
]

export const LOG_STEPS = [
  ['用 ', { kbd: 'Ctrl+Shift+P' }, ' 打开命令面板'],
  ['搜索 ', { strong: 'Report a bug (collect logs)' }],
  ['终端会生成一个包含错误日志的 ZIP，并在文件资源管理器中打开'],
  ['把 ZIP 附到 issue 里，方便结合完整上下文排查'],
]

export const FOOTER_COLS = [
  {
    title: 'RESOURCES',
    links: [
      ['GitHub 代码仓库', LINKS.repo],
      ['发布博客', LINKS.blog],
      ['常见问题（FAQ）', LINKS.faq],
      ['Agent Client Protocol', LINKS.acp],
      ['GitHub Copilot CLI', LINKS.copilotCli],
    ],
  },
  {
    title: 'CONTRIBUTE',
    links: [
      ['提交 issue', LINKS.issues],
      ['贡献者指南', LINKS.contributing],
      ['本地开发指南', LINKS.localDev],
      ['安装依赖', LINKS.deps],
    ],
  },
  {
    title: 'LEGAL',
    links: [
      ['行为准则', LINKS.coc],
      ['行为准则 FAQ', LINKS.cocFaq],
      ['安全策略', LINKS.security],
      ['隐私声明', LINKS.privacyStatement],
      ['商标与品牌指南', LINKS.trademarks],
    ],
  },
]
