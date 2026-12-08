# Assistant Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

コンピュータを操作できるマルチエージェントのデスクトップ AI アシスタント

**0.8.0** · コンピュータを昼夜操作できる、マルチエージェントのデスクトップ AI アシスタント。任意の OpenAI 互換 API で動作します。UI は簡体字中国語で、ライト / ダークテーマ付きです。

*ブラウザ設定 / Browser settings*

*会話と軌跡の再生 / Chat and trajectory replay*

*再生タイムライン / Replay timeline*

*デモからの教え始め / Teach-from-demo start*

- アシスタントごとの永続 Chromium プロファイル（Cookie / ログイン）。既存のブラウザへの CDP 接続もサポートします。
- 引き継ぎと返却、`ask_user`、軌跡の再生、デモからのスキル作成。
- 計画、振り返り、経験の記憶。自分の評価集合を作れます。
- WebSocket コンパニオン経由の遠隔コンピュータ。Telegram / Slack チャネルは既定で下書き承認付き。
- タスク編成：DAG 分割、優先度、バックオフ、一時停止 / キャンセル。
- システムまたはカスタムのプロキシ、モデル能力の自動検出、テキスト専用モデル向けの OCR 座標モード。

## スクリーンショット

![ブラウザ設定](docs/screenshots/01-browser-settings.png)

*ブラウザ設定*

![チャットと軌道の再生](docs/screenshots/02-chat-ready.png)

*チャットと軌道の再生*

![再生タイムライン](docs/screenshots/03-replay-timeline.png)

*再生タイムライン*

![デモから教える開始](docs/screenshots/04-teach-start.png)

*デモから教える開始*

## 機能

- アシスタントごとの永続 Chromium プロファイル（Cookie / ログイン）。既存のブラウザへの CDP 接続もサポートします。
- 引き継ぎと返却、`ask_user`、軌跡の再生、デモからのスキル作成。
- 計画、内省、経験メモリ。独自の評価セットを作れます。
- WebSocket コンパニオン経由の遠隔コンピュータ。Telegram / Slack チャネルは既定で下書き承認付き。
- タスク編成：DAG 分割、優先度、バックオフ、一時停止 / 取り消し。
- システムまたはカスタムのプロキシ、モデル能力の自動検出、テキスト専用モデル向けの OCR 座標モード。

## 動作環境

- Electron + Vite + React + TypeScript
- Playwright / Vitest（テスト）

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm run dev          # 開発
npm test             # Vitest
npm run build
npm run dist:win     # 任意の Windows パッケージ
```
初回起動では、OpenAI 互換モデルを接続して試験し、ウィザードを完了してください。API キーはローカルのユーザーデータディレクトリに残ります。機能の一覧はツリー内の README を参照してください。

## 技術スタック

- Electron + Vite + React + TypeScript
- Playwright / Vitest（試験）

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

