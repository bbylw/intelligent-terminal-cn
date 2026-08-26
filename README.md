<p align="center">
    <picture>
      <img src="https://raw.githubusercontent.com/microsoft/intelligent-terminal/main/images/intelligent-terminal-logo.png" alt="Intelligent Terminal 标志" width="128">
    </picture>
</p>

# 欢迎来到 Intelligent Terminal 代码仓库

<details>
  <summary><strong>目录</strong></summary>

- [什么是 Intelligent Terminal？](#什么是-intelligent-terminal)
- [安装和运行 Intelligent Terminal](#安装和运行-intelligent-terminal)
  - [通过 Microsoft Store 安装（推荐）](#通过-microsoft-store-安装推荐)
  - [通过 WinGet 安装](#通过-winget-安装)
  - [下载](#下载)
- [快速上手](#快速上手)
- [键盘快捷键](#键盘快捷键)
- [配置](#配置)
- [功能](#功能)
  - [智能体状态栏](#智能体状态栏)
  - [智能体面板](#智能体面板)
  - [智能体管理](#智能体管理)
  - [错误检测](#错误检测)
  - [命令面板](#命令面板)
- [数据与隐私](#数据与隐私)
- [构建代码](#构建代码)
- [常见问题（FAQ）](https://github.com/microsoft/intelligent-terminal/blob/main/doc/faq.md)
- [反馈](#反馈)
- [贡献](#贡献)
- [行为准则](#行为准则)
- [安全](#安全)
- [商标](#商标)

</details>

<br />

## 什么是 Intelligent Terminal

Intelligent Terminal 是 [Windows Terminal](https://github.com/microsoft/terminal) 的一个实验性分支，内置了原生的智能体（agent）集成。

Intelligent Terminal 兼容任何 [Agent Client Protocol (ACP)](https://agentclientprotocol.com/get-started/agents) 协议的智能体命令行工具（agent CLI）。你只需要在电脑上安装自己喜欢的智能体 CLI 即可。如果你还没有心仪的智能体，我们会帮你配置 [GitHub Copilot CLI](https://github.com/features/copilot/cli/)。

Intelligent Terminal 保留了你在 Windows Terminal 中钟爱的所有功能：标签页、配置文件、主题、设置、shell 以及键盘快捷键，它们都按你熟悉的方式工作。

欲了解更多信息，请阅读 [发布博客文章](https://devblogs.microsoft.com/commandline/announcing-intelligent-terminal-version-0-1/)。

---

## 安装和运行 Intelligent Terminal

> [!NOTE]
> Intelligent Terminal 需要 Windows 10 2004（19041）或更高版本。你还需要一个受支持的智能体 CLI 及订阅。[GitHub Copilot](https://github.com/features/copilot/cli/) 是默认选择。

### 通过 Microsoft Store 安装（推荐）

从 [Microsoft Store 安装 Intelligent Terminal](https://apps.microsoft.com/detail/9NMQC2SSJX24)。
这样在我们发布新版本时，你始终能通过自动升级保持最新。

### 通过 WinGet 安装

[winget](https://github.com/microsoft/winget-cli) 用户可以通过安装 `Microsoft.IntelligentTerminal`
包来下载并安装最新的 Intelligent Terminal 版本：

```powershell
winget install --id Microsoft.IntelligentTerminal -e
```

### 下载

| 分发方式 | 架构 | 链接 |
|----------|:----:|------|
| App Installer | x64、arm64、x86 | [下载](https://github.com/microsoft/intelligent-terminal/releases/latest) |

---

## 快速上手

1. 首次启动时，选择你的智能体。Intelligent Terminal 会自动检测你电脑上的多个 [ACP 兼容](https://agentclientprotocol.com/get-started/agents) 智能体 CLI（Copilot / Claude / Codex / Gemini / OpenCode）。如果未检测到任何智能体，它会默认使用 GitHub Copilot CLI 并通过 WinGet 为你安装。
2. 如果你尚未登录，智能体面板会引导你完成登录流程。对于 GitHub Copilot Enterprise，在登录提示处按 <kbd>E</kbd> 并输入你的企业主机地址（例如 `your-org.ghe.com`）；系统会记住你上次使用的主机。
3. 开始提问并使用智能体面板获取帮助。智能体能够感知你的 shell 输出，无需复制粘贴。智能体面板不会在未经你明确批准的情况下于你的 shell 中执行命令：你可以选择运行它建议的命令、将其复制到你的 shell 自行运行，或直接忽略。

> [!TIP]
> 如果在 PowerShell 中看到“running scripts is disabled on this system”或 `UnauthorizedAccess` 错误，说明你的执行策略阻止了配置文件加载，导致 Intelligent Terminal 无法初始化 shell 集成。请运行：
> ```powershell
> Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
> ```
> 如果你遇到其他问题或依赖项错误，请参阅 [installing-dependencies.md](https://github.com/microsoft/intelligent-terminal/blob/main/doc/installing-dependencies.md)。

---

## 键盘快捷键

所有快捷键都可以通过 Intelligent Terminal 的设置进行自定义。

| 快捷键 | 操作 |
|--------|------|
| <kbd>Ctrl+Shift+.</kbd> | 切换智能体面板 |
| <kbd>Ctrl+Shift+I</kbd> | 在智能体面板与终端之间切换焦点 |
| <kbd>Ctrl+Alt+.</kbd> | 带错误上下文打开智能体面板 |
| <kbd>Ctrl+Shift+/</kbd> | 打开智能体管理 |
| <kbd>Alt+Shift+/</kbd> | 以提示模式打开命令面板 |
| <kbd>Alt+Shift+B</kbd> | 打开一个不带启动提示的交互式委托智能体标签页 |
| <kbd>Alt+V</kbd> | 将剪贴板中的图片粘贴到智能体面板 |

---

## 配置

一切都可以通过 Intelligent Terminal 设置中的“智能体（Agent）”选项进行配置。

| 设置项 | 选项 |
|--------|------|
| 智能体与模型 | 默认使用 GitHub Copilot，或任意 ACP 兼容的智能体 CLI（包括自定义或本地智能体）。可在智能体面板和命令面板中分别配置。每个智能体面板也可以通过 `/model` 随时临时切换模型；在此修改全局设置会覆盖所有面板。 |
| 自定义提供方（BYOK） | 通过 GitHub Copilot 或 OpenCode，使用 OpenAI 兼容的 Chat Completions 端点接入你自己的提供方凭据和模型。在智能体设置中添加提供方（填写 Base URL、Model ID 以及可选的 API key），然后在 `/model` 中选择它。API key 存储在 Windows 凭据管理器中；像 Ollama 这类无密钥的本地端点同样受支持。 |
| 面板位置 | 上、下（默认）、左、右 |
| 错误检测 | 允许 Intelligent Terminal 自动检测命令执行失败 |
| 错误建议 | 允许 Intelligent Terminal 自动将检测到的错误发送给智能体以获取修复建议 |
| 智能体会话跟踪（钩子） | 允许 Intelligent Terminal 在会话管理界面中跟踪活动的智能体会话及其状态 |
| Token 用量显示 | 在智能体状态栏中显示或隐藏 token 用量与成本 |

你还可以将特定的智能体固定到某个配置文件上。在设置中打开一个配置文件（例如“PowerShell”或“Ubuntu”），并设定你希望其智能体面板使用的智能体。对于 WSL 配置文件，选择列表还会包含安装在该发行版内部的智能体，因此一个 Ubuntu 配置文件可以运行 Linux 侧的智能体。未配置的配置文件将继续使用全局智能体。

---

## 功能

### 智能体状态栏

<p align="center">
  <img src="https://raw.githubusercontent.com/microsoft/intelligent-terminal/main/images/intelligent-terminal-status-bar.png" alt="终端窗口底部智能体状态栏的截图">
</p>

智能体状态栏位于窗口底部，让你可以快速访问所有与智能体相关的功能。左侧是智能体面板切换按钮（快捷键：<kbd>Ctrl+Shift+.</kbd>）和错误检测图标（快捷键：<kbd>Ctrl+Alt+.</kbd>），当检测到可修复的错误时会亮起。右侧是智能体管理图标（快捷键：<kbd>Ctrl+Shift+/</kbd>），用于打开你的会话管理面板。它是一个常驻、极简的控制区域，让你与智能体之间始终不超过一次点击的距离。状态栏还可以在你工作时显示当前的 token 用量与成本；你可以在智能体设置中开启或关闭。

### 智能体面板

<p align="center">
  <img src="https://raw.githubusercontent.com/microsoft/intelligent-terminal/main/images/intelligent-terminal-agent-pane.png" alt="展示开发对话过程的智能体面板截图">
</p>

这是一个具有上下文感知能力的、停靠式的面板，运行着你选择的智能体 CLI。该面板能够感知你所有 shell（PowerShell、Bash/WSL）的输出上下文。使用 <kbd>Ctrl+Shift+.</kbd> 切换，使用 <kbd>Ctrl+Shift+I</kbd> 切换焦点。如果智能体需要执行多个或复杂的任务，它会在新标签页中启动后台任务，从而让你的活动 shell 保持专注。当智能体建议某个 shell 命令时，面板会让你选择运行或复制，而不是自动执行。使用 <kbd>Alt+V</kbd> 可将剪贴板中的图片直接粘贴到对话中，向智能体展示截图、图表或原型（智能体能否处理该图片取决于其对图片的支持情况）。

<p align="center">
  <img src="https://raw.githubusercontent.com/microsoft/intelligent-terminal/main/images/intelligent-terminal-agent-focus.png" alt="展示多个面板且带有焦点的智能体面板截图">
</p>

当有多个面板处于活动状态时，你的智能体“聚焦”所在的面板上会出现一个小的“Agent”指示标记。

在面板内部，你可以用鼠标滚动、拖拽选择，双击选中单词或三击选中整行，并按 <kbd>Ctrl+C</kbd> 复制。在输入框中按 <kbd>Up</kbd> 和 <kbd>Down</kbd> 可以回溯最近的提示。

#### 斜杠命令

在智能体面板内输入 `/` 即可查看可用命令。随时输入 `/help` 可显示命令列表。

| 命令 | 说明 |
|------|------|
| `/agent [id]` | 选择此标签页使用的智能体来源。在 WSL 面板中，选择列表包含安装在 Windows 上以及该面板所在 WSL 发行版中的智能体；绝不会列出其他发行版。 |
| `/clear` | 清空聊天回滚记录（保留当前会话） |
| `/fix [hint]` | 诊断活动终端并建议修复方案；可附加一个可选提示来引导它（例如 `/fix the path looks wrong`） |
| `/help` | 显示命令列表 |
| `/model [id]` | 选择此面板使用的模型；单独输入 `/model` 会打开选择器，`/model <id>` 则直接切换 |
| `/new` | 开始一个全新的智能体会话（丢弃历史记录） |
| `/restart` | 以干净的会话重启智能体 |
| `/sessions` | 打开智能体管理（等同于 <kbd>Ctrl+Shift+/</kbd>） |
| `/stop` | 取消正在进行的提示 |

#### 自定义提供方（BYOK）

让你的智能体运行在你自己的提供方或本机模型上。BYOK 通过 GitHub Copilot 和 OpenCode 使用 OpenAI 兼容的 Chat Completions 端点提供支持。在智能体设置中添加一个提供方（填写 Base URL、Model ID 以及可选的 API key），然后在 `/model` 选择器中选取它（已配置的模型显示为 `modelId (BYOK)`）。API key 存储在 Windows 凭据管理器中；本地的 Ollama 模型无需密钥也能正常工作：

```text
Base URL:  http://localhost:11434/v1
Model ID:  <你的本地模型>
API key:   <可选>
```

### 智能体管理

<p align="center">
  <img src="https://raw.githubusercontent.com/microsoft/intelligent-terminal/main/images/intelligent-terminal-agent-management.png" alt="展示活动智能体与过往会话的智能体管理面板截图">
</p>

查看所有活动的智能体、它们的状态以及过往的会话。从你离开的地方继续工作流，或查看一个长时间运行的任务。点击状态栏中的智能体管理图标，或按 <kbd>Ctrl+Shift+/</kbd> 打开它。

### 错误检测

<p align="center">
  <img src="https://raw.githubusercontent.com/microsoft/intelligent-terminal/main/images/intelligent-terminal-error-detection.png" alt="自动错误检测并给出修复建议的截图">
</p>

当命令执行失败时，智能体状态栏中会出现一个指示标记。点击它或按 <kbd>Ctrl+Alt+.</kbd> 即可打开智能体面板，并自动加载错误上下文。智能体可以解释发生了什么，并建议或运行修复方案。你可以在设置中配置为仅自动检测错误，或同时自动建议修复方案。你也可以随时在智能体面板中通过 `/fix` 斜杠命令触发修复。

### 命令面板

<p align="center">
  <img src="https://raw.githubusercontent.com/microsoft/intelligent-terminal/main/images/intelligent-terminal-command-palette.png" alt="带有智能体提示的命令面板截图">
</p>

在命令面板中输入 `?` 再加上你的提示，即可启动一个智能体任务。Intelligent Terminal 会注入来自活动面板的上下文，并在后台标签页中启动智能体。使用 <kbd>Alt+Shift+/</kbd> 可直接进入提示模式。

---

## 数据与隐私

Intelligent Terminal 是一个**本地传输层**。它通过 stdio/ACP 将你的提示和 shell 上下文传递给你所选择的智能体 CLI。Intelligent Terminal 自身不调用任何云 API，也不会持久化对话历史；不过，诊断日志可能会被写入磁盘，并且可能会按如下所述发送遥测数据。

### 流经终端的数据有哪些

- 你的提示（你在智能体面板或命令面板中输入的内容）
- shell 输出上下文（为提供上下文而共享给智能体的最近命令输出）
- 基础环境元数据（shell 类型、操作系统版本）

所有这些内容仅保存在活动会话的内存中，并在会话结束时被丢弃。

### 数据去向取决于你的智能体 CLI

| 智能体 CLI | 数据路由 | 条款 |
|------------|----------|------|
| [GitHub Copilot](https://github.com/features/copilot/cli/)（默认） | GitHub 后端 | [GitHub Copilot 信任中心](https://resources.github.com/copilot-trust-center/)。企业级保护措施（例如零数据保留）适用于符合条件的套餐。 |
| 第三方或自定义智能体 CLI | 由智能体供应商决定 | 受该供应商的条款约束，而非 Microsoft 或 GitHub 的协议。 |

> [!NOTE]
> 终端无法为第三方智能体 CLI 提供数据保护保证。当你选择某个智能体时，你也在选择你的数据去向。在使用前，请查阅你的智能体供应商的隐私政策。有关如何负责任地使用 GitHub Copilot 的更多信息，请参阅 [Responsible use of GitHub Copilot](https://docs.github.com/en/copilot/responsible-use/copilot-in-windows-terminal)。

### 控制方式

- 随时在 设置 > 智能体 中选择你的智能体 CLI
- 关闭自动错误检测，以防止 shell 输出被自动检测
- Intelligent Terminal 在代表你在 shell 中运行命令前，始终会先征求你的同意

Intelligent Terminal 仅收集使用情况数据并将其发送给 Microsoft，以帮助我们改进产品和服务。请阅读我们的 [隐私声明](https://go.microsoft.com/fwlink/?LinkID=824704) 了解更多信息。有关如何禁用遥测的详情与说明，请参阅 [PRIVACY.md](https://github.com/microsoft/intelligent-terminal/blob/main/PRIVACY.md)。

### 数据收集

本软件可能会收集有关你以及你对软件使用情况的信息，并将其发送给 Microsoft。Microsoft 可能会利用这些信息提供服务并改进我们的产品和服务。你可以按照代码仓库中的说明关闭遥测。软件中还有一些功能可能使你与 Microsoft 能够收集你的应用程序用户的数据。如果你使用这些功能，你必须遵守适用法律，包括向你的应用程序用户提供适当的通知，并附上 Microsoft 隐私声明的副本。我们的隐私声明位于 https://go.microsoft.com/fwlink/?LinkID=824704。你可以在帮助文档和我们的隐私声明中了解更多关于数据收集与使用的信息。你使用本软件即表示你同意这些做法。

---

## 构建代码

构建 Intelligent Terminal 与构建 Windows Terminal 相同。有关先决条件、构建说明和调试步骤，请参阅 Windows Terminal README 中的 [开发者指南](https://github.com/microsoft/terminal#developer-guidance) 部分。

---

## 反馈

Intelligent Terminal 目前处于实验阶段。如果你有功能请求或发现了 bug，请在 GitHub 代码仓库中 [提交 issue](https://github.com/microsoft/intelligent-terminal/issues)。

### 收集日志

为帮助我们调查 bug，请在提交 issue 时收集并附上诊断日志：

1. 使用 <kbd>Ctrl+Shift+P</kbd> 打开命令面板
2. 搜索 **Report a bug (collect logs)**（报告 bug（收集日志））

<p align="center">
  <img src="https://raw.githubusercontent.com/microsoft/intelligent-terminal/main/images/intelligent-terminal-collect-logs.png" alt="命令面板中显示“Report a bug (collect logs)”命令的截图">
</p>

3. 会生成一个包含错误日志的 ZIP 文件，并在文件资源管理器中打开
4. 将该 ZIP 文件附加到你的 issue 中，以便我们结合完整上下文进行调查

Intelligent Terminal 作为一个独立应用发布，并安装在你现有的 Windows Terminal 旁边。如果你不希望终端中包含智能体，对你而言一切照旧。借助这种模式，我们可以与你——社区——一起学习、实验并迭代，探索这一演进可能呈现的样子，同时不会破坏你现有的 Windows Terminal 工作流。

---

## 贡献

我们很高兴能与你——我们出色的社区——并肩协作，共同构建和完善 Intelligent Terminal！

**在开始进行某项功能/修复之前**，请阅读并遵循 [Windows Terminal 贡献者指南](https://github.com/microsoft/terminal/blob/main/CONTRIBUTING.md)。贡献流程是相同的。

有关本代码仓库的本地开发/构建，请参阅：
[quick-start-local-dev](https://github.com/microsoft/intelligent-terminal/blob/main/doc/quick-start-local-dev.md)

---

## 行为准则

本项目采用了 [Microsoft 开源行为准则](https://opensource.microsoft.com/codeofconduct/)。如需更多信息，请参阅 [行为准则 FAQ](https://opensource.microsoft.com/codeofconduct/faq/)，或如有任何疑问或意见，请联系 [opencode@microsoft.com](mailto:opencode@microsoft.com)。

---

## 安全

如果你认为在本代码仓库中发现了安全漏洞，请按照 [SECURITY.md](https://github.com/microsoft/intelligent-terminal/blob/main/SECURITY.md) 中的说明进行报告。

---

## 商标

本项目可能包含项目、产品或服务相关的商标或标志。Microsoft 商标或标志的授权使用须遵守并遵循 [Microsoft 商标与品牌指南](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks/usage/general)。在修改后的项目版本中使用 Microsoft 商标或标志时，不得引起混淆或暗示 Microsoft 的赞助。任何第三方商标或标志的使用均须遵守该第三方的政策。
