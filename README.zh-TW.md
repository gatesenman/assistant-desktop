# 小助手 Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

小助手 Desktop — 可 7×24 操控電腦的多智能體桌面 AI 助理

**0.8.0** · 能 7×24 操控整臺電腦的多智能體桌面 AI 助理。支持任意 OpenAI 相容接口，介面爲簡體中文，可切換淺色 / 深色。

*瀏覽器設定 / Browser settings*

*對話與軌跡回放 / Chat and trajectory replay*

*回放時間線 / Replay timeline*

*示教開始 / Teach-from-demo start*

- 持久化 Chromium Profile（保留登入態 / Cookie），可按助手分目錄；也支持 CDP 連接已有瀏覽器。
- 接管與交還、向使用者提問（ask_user）、軌跡回放與示教技能。
- 規劃、反思與經驗記憶；可自建評測集。
- 遠程電腦（WebSocket 伴侶）、Telegram / Slack 等消息通道，外發預設需草稿審批。
- 任務編排：大目標拆 DAG、優先級、失敗退避、暫停 / 取消。
- 系統 / 自定義代理，模型能力自動檢測；純文本模型可用 OCR 坐標模式操控電腦。

- Electron + Vite + React + TypeScript
- Playwright / Vitest（測試）

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm run dev          # 開發
npm test             # Vitest
npm run build
npm run dist:win     # 如需自行打包 Windows 安裝包
```
首次使用需在嚮導中配置並測試一個 OpenAI 相容模型。API Key 只保存在本機使用者資料目錄。更細的功能說明見源碼樹中的 README。

歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

`package.json` 聲明爲 MIT。根目錄現已提供 [LICENSE](LICENSE) 檔案（MIT）。

## 介面截圖

![瀏覽器設定](docs/screenshots/01-browser-settings.png)

*瀏覽器設定*

![對話與軌跡回放](docs/screenshots/02-chat-ready.png)

*對話與軌跡回放*

![回放時間線](docs/screenshots/03-replay-timeline.png)

*回放時間線*

![示教開始](docs/screenshots/04-teach-start.png)

*示教開始*

## 功能特色

- 持久化 Chromium Profile（保留登入態 / Cookie），可按助手分目錄；也支持 CDP 連接已有瀏覽器。
- 接管與交還、向使用者提問（ask_user）、軌跡回放與示教技能。
- 規劃、反思與經驗記憶；可自建評測集。
- 遠程電腦（WebSocket 伴侶）、Telegram / Slack 等消息通道，外發預設需草稿審批。
- 任務編排：大目標拆 DAG、優先級、失敗退避、暫停 / 取消。
- 系統 / 自定義代理，模型能力自動檢測；純文本模型可用 OCR 坐標模式操控電腦。

## 執行環境

- Electron + Vite + React + TypeScript
- Playwright / Vitest（測試）

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm run dev          # 開發
npm test             # Vitest
npm run build
npm run dist:win     # 如需自行打包 Windows 安裝包
```
首次使用需在嚮導中配置並測試一個 OpenAI 相容模型。API Key 只保存在本機使用者資料目錄。更細的功能說明見源碼樹中的 README。

## 技術棧

- Electron + Vite + React + TypeScript
- Playwright / Vitest（測試）

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/assistant-desktop/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

