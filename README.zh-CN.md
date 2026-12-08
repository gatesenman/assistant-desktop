# 小助手 Desktop

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

小助手 Desktop — 可 7×24 操控电脑的多智能体桌面 AI 助理

**0.8.0** · 能 7×24 操控整台电脑的多智能体桌面 AI 助理。支持任意 OpenAI 兼容接口，界面为简体中文，可切换浅色 / 深色。

*浏览器设置 / Browser settings*

*对话与轨迹回放 / Chat and trajectory replay*

*回放时间线 / Replay timeline*

*示教开始 / Teach-from-demo start*

- 持久化 Chromium Profile（保留登录态 / Cookie），可按助手分目录；也支持 CDP 连接已有浏览器。
- 接管与交还、向用户提问（ask_user）、轨迹回放与示教技能。
- 规划、反思与经验记忆；可自建评测集。
- 远程电脑（WebSocket 伴侣）、Telegram / Slack 等消息通道，外发默认需草稿审批。
- 任务编排：大目标拆 DAG、优先级、失败退避、暂停 / 取消。
- 系统 / 自定义代理，模型能力自动检测；纯文本模型可用 OCR 坐标模式操控电脑。

- Electron + Vite + React + TypeScript
- Playwright / Vitest（测试）

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run dev          # 开发
npm test             # Vitest
npm run build
npm run dist:win     # 如需自行打包 Windows 安装包
```
首次使用需在向导中配置并测试一个 OpenAI 兼容模型。API Key 只保存在本机用户数据目录。更细的功能说明见源码树中的 README。

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

`package.json` 声明为 MIT。根目录现已提供 [LICENSE](LICENSE) 文件（MIT）。

## 界面截图

![浏览器设置](docs/screenshots/01-browser-settings.png)

*浏览器设置*

![对话与轨迹回放](docs/screenshots/02-chat-ready.png)

*对话与轨迹回放*

![回放时间线](docs/screenshots/03-replay-timeline.png)

*回放时间线*

![示教开始](docs/screenshots/04-teach-start.png)

*示教开始*

## 功能特性

- 持久化 Chromium Profile（保留登录态 / Cookie），可按助手分目录；也支持 CDP 连接已有浏览器。
- 接管与交还、向用户提问（ask_user）、轨迹回放与示教技能。
- 规划、反思与经验记忆；可自建评测集。
- 远程电脑（WebSocket 伴侣）、Telegram / Slack 等消息通道，外发默认需草稿审批。
- 任务编排：大目标拆 DAG、优先级、失败退避、暂停 / 取消。
- 系统 / 自定义代理，模型能力自动检测；纯文本模型可用 OCR 坐标模式操控电脑。

## 运行环境

- Electron + Vite + React + TypeScript
- Playwright / Vitest（测试）

## 安装

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run dev          # 开发
npm test             # Vitest
npm run build
npm run dist:win     # 如需自行打包 Windows 安装包
```
首次使用需在向导中配置并测试一个 OpenAI 兼容模型。API Key 只保存在本机用户数据目录。更细的功能说明见源码树中的 README。

## 技术栈

- Electron + Vite + React + TypeScript
- Playwright / Vitest（测试）

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/assistant-desktop/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

