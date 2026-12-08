# Assistant Desktop

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Multi-agent desktop AI assistant that can operate your computer

**0.8.0** · A multi-agent desktop AI assistant that can operate the computer around the clock. Works with any OpenAI-compatible API. UI is Simplified Chinese, with light/dark themes.

*Browser settings*

*Chat and trajectory replay*

*Replay timeline*

*Teach-from-demo start*

- Persistent Chromium profiles (cookies / login) per assistant; CDP attach to an existing browser is also supported.
- Takeover and hand-back, `ask_user`, trajectory replay, and teach-from-demo skills.
- Planning, reflection, and experiential memory; you can build your own eval set.
- Remote computers via a WebSocket companion; Telegram / Slack channels with draft approval by default.
- Task orchestration: DAG split, priorities, backoff, pause / cancel.
- System or custom proxies, automatic model-capability detection, and an OCR coordinate mode for text-only models.

## Screenshots

![Browser settings](docs/screenshots/01-browser-settings.png)

*Browser settings*

![Chat and trajectory replay](docs/screenshots/02-chat-ready.png)

*Chat and trajectory replay*

![Replay timeline](docs/screenshots/03-replay-timeline.png)

*Replay timeline*

![Teach-from-demo start](docs/screenshots/04-teach-start.png)

*Teach-from-demo start*

## Features

- Persistent Chromium profiles (cookies / login) per assistant; CDP attach to an existing browser is also supported.
- Takeover and hand-back, `ask_user`, trajectory replay, and teach-from-demo skills.
- Planning, reflection, and experiential memory; you can build your own eval set.
- Remote computers via a WebSocket companion; Telegram / Slack channels with draft approval by default.
- Task orchestration: DAG split, priorities, backoff, pause / cancel.
- System or custom proxies, automatic model-capability detection, and an OCR coordinate mode for text-only models.

## Requirements

- Electron + Vite + React + TypeScript
- Playwright / Vitest (tests)

## Installation

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm run dev          # development
npm test             # Vitest
npm run build
npm run dist:win     # optional Windows package
```
On first launch, complete the wizard by connecting and testing an OpenAI-compatible model. API keys stay in the local user data directory. See the in-tree README for a full feature list.

## Tech stack

- Electron + Vite + React + TypeScript
- Playwright / Vitest (tests)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/assistant-desktop/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/assistant-desktop/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/assistant-desktop/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

