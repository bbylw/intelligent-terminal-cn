<p align="center">
  <img src="public/favicon.svg" alt="Intelligent Terminal 标志" width="96">
</p>

# 欢迎来到 Intelligent Terminal 代码仓库

<details>
  <summary><strong>目录</strong></summary>

- [什么是 Intelligent Terminal](#什么是-intelligent-terminal)
- [放进工作流里用](#放进工作流里用)
- [安装和运行](#安装和运行)
- [快速上手](#快速上手)
- [键盘快捷键](#键盘快捷键)
- [配置](#配置)
- [功能](#功能)
  - [侧边栏](#侧边栏)
  - [智能体状态栏](#智能体状态栏)
  - [智能体面板](#智能体面板)
  - [斜杠命令](#斜杠命令)
  - [自定义提供方（BYOK）](#自定义提供方byok)
  - [智能体管理](#智能体管理)
  - [错误检测](#错误检测)
  - [命令面板](#命令面板)
- [数据与隐私](#数据与隐私)
- [构建代码](#构建代码)
- [常见问题](https://github.com/microsoft/intelligent-terminal/blob/main/doc/faq.md)
- [反馈](#反馈)
- [贡献](#贡献)
- [行为准则](#行为准则)
- [安全](#安全)
- [商标](#商标)

</details>

<br />

## 什么是 Intelligent Terminal

Intelligent Terminal 是 [Windows Terminal](https://github.com/microsoft/terminal) 的实验性分支，内置原生智能体集成。它安装在你现有的 Windows Terminal 旁边，而不是取代它。

它兼容任何[符合 Agent Client Protocol（ACP）](https://agentclientprotocol.com/get-started/agents)的智能体 CLI。把喜欢的智能体 CLI 装到电脑上即可；如果没有被检测到，[在设置里补上它的 ACP 命令](https://github.com/microsoft/intelligent-terminal/blob/main/doc/faq.md#4-can-i-use-a-custom-acp-compatible-agent-qwen-cline-goose-cursor-)就行。还没有心仪的智能体时，会自动为你配置 [GitHub Copilot CLI](https://github.com/features/copilot/cli/)。

Windows Terminal 里你喜欢的那些东西，Intelligent Terminal 都保留了：标签页、配置文件、主题、设置、shell 与键盘快捷键，全部按你熟悉的方式工作。

更多背景见[发布博客](https://devblogs.microsoft.com/commandline/announcing-intelligent-terminal-version-0-1/)。

## 放进工作流里用

- **带上自己的模型（BYOM）。** [连接电脑上的模型或你选定的托管端点](https://github.com/microsoft/intelligent-terminal/blob/main/doc/local-models.md)。问一条命令为什么失败，或者顺手解决问题，都不必再把终端输出复制到别的应用里。
- **不切标签页也知道智能体在做什么。** [侧边栏会显示任何上报 OSC 7501 的智能体](https://github.com/microsoft/intelligent-terminal/blob/main/doc/osc-7501-quickstart.md#see-what-your-agents-are-doing)发来的实时状态，包括你自己搭的智能体。哪个任务在推进、哪个在等你回答，一眼可见。
- **自己的工具也能报到。** [让脚本把进度、结果和等待输入的状态写进侧边栏](https://github.com/microsoft/intelligent-terminal/blob/main/doc/osc-7501-quickstart.md#show-live-status-from-your-own-tools)，无论是在跑构建、导入数据还是查部署。不需要 AI 智能体。

---

## 安装和运行

> [!NOTE]
> Intelligent Terminal 需要 Windows 10 2004（19041）或更高版本，以及一个受支持的智能体 CLI。[GitHub Copilot](https://github.com/features/copilot/cli/) 是默认选择。账号、订阅与 API key 的要求取决于你的智能体与模型提供方；本地模型也可以通过兼容的智能体使用。

### 通过 Microsoft Store 安装（推荐）

从 [Microsoft Store 安装 Intelligent Terminal](https://apps.microsoft.com/detail/9NMQC2SSJX24)。这样新版本发布时会自动升级，始终停在最新构建。

### 通过 WinGet 安装

[winget](https://github.com/microsoft/winget-cli) 用户可以通过安装 `Microsoft.IntelligentTerminal` 包来获取最新版本：

```powershell
winget install --id Microsoft.IntelligentTerminal -e
```

### 下载

| 分发方式 | 架构 | 链接 |
|----------|:----:|------|
| App Installer | x64、arm64、x86 | [下载](https://github.com/microsoft/intelligent-terminal/releases/latest) |

---

## 快速上手

1. 首次启动时选择智能体。Intelligent Terminal 会自动检测本机上的多个 [ACP 兼容](https://agentclientprotocol.com/get-started/agents)智能体（Copilot / Claude / Codex / Gemini / OpenCode / Antigravity）。如果一个都没找到，会默认使用 GitHub Copilot CLI，并通过 WinGet 自动装好。
2. 使用智能体自带的默认服务，按提示登录；也可以[连接本地模型或托管端点](https://github.com/microsoft/intelligent-terminal/blob/main/doc/local-models.md)。GitHub Copilot Enterprise 用户可在登录提示处按 <kbd>E</kbd> 输入企业主机（例如 `your-org.ghe.com`），上次使用的主机会被记住。
3. 在[智能体面板](#智能体面板)里询问 shell 输出。出现命令建议时，由你决定运行、复制到 shell 里自己跑，还是关掉。[试试用本地模型给出修复建议](https://github.com/microsoft/intelligent-terminal/blob/main/doc/local-models.md#check-that-your-local-model-can-help)。

> [!TIP]
> 如果在 PowerShell 中看到 "running scripts is disabled on this system" 或 `UnauthorizedAccess` 错误，说明执行策略挡住了配置文件，Intelligent Terminal 无法初始化 shell 集成。请运行：
> ```powershell
> Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
> ```
> 其他问题或依赖报错，见 [installing-dependencies.md](https://github.com/microsoft/intelligent-terminal/blob/main/doc/installing-dependencies.md)。

---

## 键盘快捷键

所有快捷键都可以在 Intelligent Terminal 的设置里自定义。

| 快捷键 | 操作 |
|--------|------|
| <kbd>Ctrl+Shift+.</kbd> | 切换智能体面板 |
| <kbd>Ctrl+Shift+I</kbd> | 在智能体面板与终端之间切换焦点 |
| <kbd>Ctrl+Alt+.</kbd> | 带错误上下文打开智能体面板 |
| <kbd>Ctrl+Shift+/</kbd> | 打开智能体管理 |
| <kbd>Ctrl+Shift+S</kbd> | 显示或隐藏侧边栏 |
| <kbd>Ctrl+Shift+G</kbd> | 切换侧边栏的「仅智能体」过滤 |
| <kbd>Alt+Shift+/</kbd> | 以提示模式打开命令面板 |
| <kbd>Alt+Shift+B</kbd> | 打开不带启动提示的交互式委托智能体标签页 |
| <kbd>Alt+V</kbd> | 把剪贴板中的图片粘贴进智能体面板 |

---

## 配置

智能体相关功能在 **设置 > 智能体** 中配置。智能体面板与命令面板各自持有独立的智能体选择。

| 设置项 | 选项 | 快捷键 / 命令 |
|--------|------|---------------|
| 智能体 | 选择智能体面板使用的智能体。GitHub Copilot 为默认项，也支持其他内置智能体与自定义 ACP 命令。 | `/agent` |
| 模型 | 选择智能体面板使用的模型。可以配置智能体提供的会话选项，也可以为当前面板选择一个已配置的 BYOK 模型。 | `/config`、`/model` |
| 自定义端点或本地模型 | [把智能体面板连接到你的模型服务](#自定义提供方byok)。 | `/model` 选择已添加的模型 |
| 面板位置 | 上、下（默认）、左、右。 | `/move left\|right\|up\|down` |
| 错误检测 | **关闭**、**检测错误**（默认）、**检测并修复错误**。检测错误只在本机进行；检测并修复会把失败上下文自动发给智能体以获取修复建议。 | <kbd>Ctrl+Alt+.</kbd> 分析错误；`/fix` 手动诊断 |
| 会话 | 跟踪正在运行的智能体与需要你处理的会话，默认开启。 | <kbd>Ctrl+Shift+/</kbd> 或 `/sessions` 打开智能体管理 |
| Token 用量 | 智能体上报时，显示剩余上下文与会话花费，默认开启。 | |
| Markdown 格式 | 流式输出结束后格式化智能体回复，包括从历史里加载的回复，默认开启。 | |
| 自动批准 | 让智能体以 CLI 提供的完整权限运行，默认关闭；是否可用取决于智能体与组织策略。终端操作卡片仍然需要你确认。 | |
| 命令面板 > Agent CLI | 选择命令面板委托任务与新建交互式委托标签页使用的智能体。 | <kbd>Alt+Shift+/</kbd> 打开提示模式；<kbd>Alt+Shift+B</kbd> 新建交互式智能体标签页 |

这些快捷键用于打开或使用对应功能，并不会切换它的设置。所有按键绑定都可以自定义。

也可以把某个智能体固定到配置文件上。在设置里打开一个配置文件（例如 "PowerShell" 或 "Ubuntu"），指定它的智能体面板要使用的智能体。对于 WSL 配置文件，选择列表还会包含安装在该发行版内部的智能体，因此一个 Ubuntu 配置文件可以运行 Linux 侧的智能体。没有配置的配置文件继续沿用全局设置。

安装在 Windows 上的智能体 CLI 也会作为独立配置文件出现在新建标签页的下拉列表里，与 shell 并列，并带有自己的智能体图标。它们启动的是智能体原生的交互界面，与内置智能体面板互不影响。工作目录、外观与受支持的智能体选项在配置文件编辑器里调整；要改变默认分屏目标，请编辑该配置文件的 `defaultSplitProfile`（位于 `settings.json`），此项不在配置文件编辑器中提供。详见[原生智能体配置文件](https://github.com/microsoft/intelligent-terminal/blob/main/doc/agent-profiles.md)。

Google Antigravity 在 Windows 与 WSL 中都可用于智能体面板。只要选中的来源里装了 `agy` CLI，Intelligent Terminal 会在你连接或于设置中加载其模型时，自动下载并准备好对应的 ACP 服务；也可以手动安装，见 [Antigravity 配置说明](https://github.com/microsoft/intelligent-terminal/blob/main/doc/installing-dependencies.md#google-antigravity-acp-windows-and-wsl)。

认证、模型选择与权限模式通过 ACP 提供。交互式委托与 shell 会话钩子使用 `agy` CLI。ACP 与 CLI 的会话恢复路径彼此独立，ACP 不会列出 CLI 的冷启动历史。

当 **设置 > 智能体 > 会话** 关闭时，会话管理会在标题下给出提示，建议开启以获得完整体验。已有的钩子不会被移除，可能继续上报活动；该设置控制的是钩子的安装与更新。重新开启后提示消失，组织策略不允许开启时也不会显示。

---

## 功能

### 侧边栏

<p align="center">
  <img src="public/img/intelligent-terminal-sidebar.webp" alt="侧边栏显示终端标签页、智能体状态与最近智能体会话" width="880">
</p>

在侧边栏里管理标签页与智能体会话。按 <kbd>Ctrl+Shift+S</kbd> 显示或隐藏。用侧边栏的显示选项菜单过滤智能体标签页、显示最近的智能体会话。

- **标签页**：列出终端标签页，可显示工作目录、Git 分支、智能体状态等细节。
- **仅智能体**：只保留智能体标签页。按 <kbd>Ctrl+Shift+G</kbd> 切换。
- **搜索**：查找打开的标签页与最近的智能体会话，包括被当前显示过滤隐藏的项。
- **最近的智能体会话**：回到受支持的对话。折叠这一段会隐藏这些行，但不会关闭智能体，也不会删除会话。

想回到顶部标签栏，右键任意标签页并更改布局即可。

### 智能体状态栏

<p align="center">
  <img src="public/img/intelligent-terminal-status-bar.webp" alt="位于窗口底部的智能体状态栏" width="880">
</p>

智能体状态栏位于窗口底部。左侧是智能体面板开关（<kbd>Ctrl+Shift+.</kbd>）与错误检测图标（<kbd>Ctrl+Alt+.</kbd>），检测到可修复的错误时会亮起。

在横向标签模式下，会话图标出现在右下角，用于打开智能体管理（<kbd>Ctrl+Shift+/</kbd>）。在侧边栏模式下该图标不显示，改用侧边栏的 **最近的智能体会话**。

状态栏还可以显示剩余上下文与会话花费（在智能体上报时）；在 **设置 > 智能体 > Token 用量** 里开关。

### 智能体面板

<p align="center">
  <img src="public/img/intelligent-terminal-agent-pane.webp" alt="智能体面板中的一段开发对话" width="880">
</p>

一个停靠式面板，运行你选择的智能体 CLI，并具备上下文：它能读到你在所有 shell（PowerShell、Bash/WSL）里的输出。用 <kbd>Ctrl+Shift+.</kbd> 切换，用 <kbd>Ctrl+Shift+I</kbd> 切换焦点。如果智能体需要处理多个或复杂的任务，它会在新标签页里启动后台任务，让你的活动 shell 保持专注。当智能体建议一条 shell 命令时，面板提供运行或复制两种选择，而不是自动执行。用 <kbd>Alt+V</kbd> 可以把剪贴板里的图片直接贴进对话，向智能体展示截图、示意图或原型（能否基于图片行动取决于智能体对图片的支持）。

<p align="center">
  <img src="public/img/intelligent-terminal-agent-focus.webp" alt="多个面板同时打开时，被聚焦的智能体面板上出现 Agent 指示" width="880">
</p>

同时打开多个面板时，智能体「聚焦」所在的面板上会出现一个小的 "Agent" 指示。

面板内可以用鼠标滚动、拖拽选择，双击选中单词、三击选中整行，按 <kbd>Ctrl+C</kbd> 复制。在输入框里按 <kbd>Up</kbd> 和 <kbd>Down</kbd> 可以回溯最近的提示。

#### 斜杠命令

在智能体面板内输入 `/` 可以看到可用命令，随时输入 `/help` 显示列表。

| 命令 | 说明 |
|------|------|
| `/agent [id]` | 选择此标签页使用的智能体来源。在 WSL 面板中，选择列表包含安装在 Windows 上以及该面板所在 WSL 发行版中的智能体；绝不会列出其他发行版。 |
| `/clear` | 清空聊天回滚记录（保留当前会话） |
| `/config` | 用智能体暴露的选项配置当前会话。例如使用 GitHub Copilot 时，可以设置模式（agent、plan 或 autopilot）、模型、推理强度，以及使用工具前是否需要批准。 |
| `/fix [hint]` | 诊断活动终端并建议修复方案；可附加一个可选提示来引导它（例如 `/fix the path looks wrong`） |
| `/help` | 显示命令列表 |
| `/model [id]` | 打开此面板的模型选择器，或用 `/model <id>` 直接切换 |
| `/move [position]` | 只移动当前标签页的面板，不改全局设置、不影响其他标签页；可用 `/move left\|right\|up\|down`（简写 `l`/`r`/`u`/`d`） |
| `/new` | 开始一个全新的智能体会话（丢弃历史记录） |
| `/restart` | 以干净的会话重启智能体 |
| `/sessions` | 打开智能体管理（等同于 <kbd>Ctrl+Shift+/</kbd>） |
| `/stop` | 取消正在进行的提示 |

#### 自定义提供方（BYOK）

[连接本地模型或托管端点](https://github.com/microsoft/intelligent-terminal/blob/main/doc/local-models.md#connect-a-local-model)，它需要支持 OpenAI 兼容的 Chat Completions。GitHub Copilot 与 OpenCode 共用这份设置。其他智能体请查看[该智能体自己的提供方选项](https://github.com/microsoft/intelligent-terminal/blob/main/doc/local-models.md#already-using-an-agent-cli)。

### 智能体管理

<p align="center">
  <img src="public/img/intelligent-terminal-agent-management.webp" alt="智能体管理面板列出活动智能体与过往会话" width="880">
</p>

在横向标签模式下，按 <kbd>Ctrl+Shift+/</kbd> 或点击会话图标，可以找到被跟踪的会话，包括其他窗口里的。在侧边栏模式下，使用 **最近的智能体会话**。

在侧边栏的显示选项里打开 **状态**，就能在打开的标签页上看到进度与等待输入的请求。任何会上报 OSC 7501 的 CLI 都能[在它的标签页上显示状态](https://github.com/microsoft/intelligent-terminal/blob/main/doc/osc-7501-quickstart.md#see-what-your-agents-are-doing)，包括自定义智能体。

当被跟踪的内置智能体会话处于活动状态时，它的终端面板会使用智能体的图标。竖向面板行显示各自的图标；两种布局下的标签头都跟随获得焦点的终端面板。把焦点放在 AI 辅助面板上时，来源仍是它关联的终端面板。会话结束，或提供方为自定义/未知时，改用配置文件图标。无论 **状态** 是否被选为可见的标签元数据，这一行为都成立。

侧边栏里的标签元数据（包括 **状态**）遵循同一个终端来源。把焦点放到 AI 辅助面板上不会替换成辅助面板的状态，而且你在使用辅助面板时终端的状态会继续更新。

### 错误检测

<p align="center">
  <img src="public/img/intelligent-terminal-error-detection.webp" alt="自动检测到错误并给出修复建议" width="880">
</p>

命令执行失败时，智能体状态栏会出现指示标记。点击它或按 <kbd>Ctrl+Alt+.</kbd>，即可带着已加载的错误上下文打开智能体面板。智能体会解释发生了什么，并建议或运行修复方案。可以在设置里配置为仅自动检测错误，或同时自动建议修复方案。也可以随时在面板里用 `/fix` 斜杠命令触发修复。

### 命令面板

<p align="center">
  <img src="public/img/intelligent-terminal-command-palette.webp" alt="命令面板中输入问号派发智能体任务" width="880">
</p>

在命令面板里输入 `?` 加上你的提示，即可启动一个智能体任务。Intelligent Terminal 会注入活动面板的上下文，并让智能体在后台标签页里开始工作。用 <kbd>Alt+Shift+/</kbd> 直接跳进提示模式。

---

## 数据与隐私

Intelligent Terminal 是一个**本地传输层**。它通过 stdio/ACP 把你的提示与 shell 上下文交给你选择的智能体 CLI。Intelligent Terminal 自身不调用任何云 API，也不持久化对话历史；不过诊断日志可能写入磁盘，遥测也可能按下文所述上报。

### 流经终端的数据

- 你的提示（你在智能体面板或命令面板里输入的内容）
- shell 输出上下文（为提供上下文而共享给智能体的最近命令输出）
- 基础环境元数据（shell 类型、操作系统版本）

这些内容只保存在活动会话的内存中，会话结束时即被丢弃。

### 数据去向取决于你的智能体 CLI

| 智能体 CLI | 数据路由 | 条款 |
|------------|----------|------|
| 使用默认服务的 [GitHub Copilot](https://github.com/features/copilot/cli/) | GitHub 后端 | [GitHub Copilot 信任中心](https://resources.github.com/copilot-trust-center/)。符合条件的套餐适用企业级保护措施（例如零数据保留）。 |
| [自定义模型提供方](https://github.com/microsoft/intelligent-terminal/blob/main/doc/local-models.md) | 智能体把模型请求发给你配置的端点。 | 请同时确认智能体与模型提供方的条款。 |
| 第三方或自定义智能体 CLI | 由智能体供应商决定 | 受该供应商的条款约束，而非 Microsoft 或 GitHub 的协议。 |

> [!NOTE]
> 终端无法为第三方智能体 CLI 提供数据保护保证。选择某个智能体时，你也在选择数据去向。使用前请查阅智能体供应商的隐私政策。负责任地使用 GitHub Copilot 的说明见 [Responsible use of GitHub Copilot](https://docs.github.com/en/copilot/responsible-use/copilot-in-windows-terminal)。

### 控制方式

- 随时在 设置 > 智能体 里更换智能体 CLI
- 关闭自动错误检测，shell 输出就不会被自动分析
- Intelligent Terminal 在执行来自操作卡片的命令前一定先征求确认；智能体自带的工具遵循它的[权限设置](#配置)

Intelligent Terminal 只收集使用情况数据并发送给 Microsoft，以帮助我们改进产品与服务。更多信息见[隐私声明](https://go.microsoft.com/fwlink/?LinkID=824704)，细节与关闭遥测的说明见 [PRIVACY.md](https://github.com/microsoft/intelligent-terminal/blob/main/PRIVACY.md)。

### 数据收集

本软件可能收集有关你以及你对软件使用情况的信息，并发送给 Microsoft。Microsoft 可能利用这些信息提供服务并改进产品与服务。你可以按照代码仓库里的说明关闭遥测。软件中还有一些功能可能使你与 Microsoft 能够收集你的应用用户的数据。如果你使用这些功能，必须遵守适用法律，包括向应用用户提供适当的通知并附上 Microsoft 隐私声明的副本。隐私声明位于 https://go.microsoft.com/fwlink/?LinkID=824704。你可以在帮助文档与隐私声明中进一步了解数据收集与使用方式。使用本软件即表示你同意这些做法。

---

## 构建代码

构建 Intelligent Terminal 与构建 Windows Terminal 相同。先决条件、构建步骤与调试方式见 Windows Terminal README 中的[开发者指南](https://github.com/microsoft/terminal#developer-guidance)一节。本地开发与构建见 [quick-start-local-dev](https://github.com/microsoft/intelligent-terminal/blob/main/doc/quick-start-local-dev.md)。

---

## 反馈

Intelligent Terminal 处于实验阶段。如果有功能请求或发现了 bug，请在 GitHub 代码仓库中[提交 issue](https://github.com/microsoft/intelligent-terminal/issues)。

### 收集日志

为了帮助我们排查 bug，提交 issue 时请收集并附上诊断日志：

1. 用 <kbd>Ctrl+Shift+P</kbd> 打开命令面板
2. 搜索 **Report a bug (collect logs)**

<p align="center">
  <img src="public/img/intelligent-terminal-collect-logs.webp" alt="命令面板中显示 Report a bug (collect logs) 命令" width="720">
</p>

3. 会生成一个包含错误日志的 ZIP 文件，并在文件资源管理器中打开
4. 把该 ZIP 附到 issue 中，以便结合完整上下文排查

Intelligent Terminal 作为独立应用发布，安装在现有的 Windows Terminal 旁边。如果不希望终端里包含智能体，一切照旧。借助这种方式，我们可以与你、与社区一起学习、实验并迭代，探索这条演进路径，同时不破坏你现有的 Windows Terminal 工作流。

---

## 贡献

很高兴能与你，与我们出色的社区，并肩构建和完善 Intelligent Terminal。

**在动手做某个功能或修复之前**，请先阅读并遵循 [Windows Terminal 贡献者指南](https://github.com/microsoft/terminal/blob/main/CONTRIBUTING.md)。贡献流程是一致的。

本地开发与构建见 [quick-start-local-dev](https://github.com/microsoft/intelligent-terminal/blob/main/doc/quick-start-local-dev.md)。

---

## 行为准则

本项目采用了 [Microsoft 开源行为准则](https://opensource.microsoft.com/codeofconduct/)。更多信息见[行为准则 FAQ](https://opensource.microsoft.com/codeofconduct/faq/)，或如有其他疑问与意见，请联系 [opencode@microsoft.com](mailto:opencode@microsoft.com)。

---

## 安全

如果你认为在本项目中发现了安全漏洞，请按照 [SECURITY.md](https://github.com/microsoft/intelligent-terminal/blob/main/SECURITY.md) 里的说明进行报告。

---

## 商标

本项目可能包含项目、产品或服务的商标或标志。Microsoft 商标或标志的授权使用须遵守并遵循 [Microsoft 商标与品牌指南](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks/usage/general)。在修改后的项目版本中使用 Microsoft 商标或标志时，不得引起混淆或暗示 Microsoft 的赞助。任何第三方商标或标志的使用均须遵守该第三方的政策。
