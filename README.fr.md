# Assistant Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Assistant IA de bureau multi-agents qui peut faire fonctionner votre ordinateur

**0.8.0** · Un assistant IA de bureau multi-agents qui peut faire fonctionner l'ordinateur en continu. Fonctionne avec toute API compatible OpenAI. L'IU est en chinois simplifié, avec des thèmes clair/sombre.

*Réglages du navigateur / Browser settings*

*Discussion et relecture des trajectoires / Chat and trajectory replay*

*Chronologie de relecture / Replay timeline*

*Début de l'enseignement depuis une démonstration / Teach-from-demo start*

- Profils Chromium persistants (cookies / connexion) par assistant ; l'attachement CDP à un navigateur existant est aussi pris en charge.
- Prise en main et restitution, `ask_user`, relecture des trajectoires et compétences apprises d'une démonstration.
- Planification, réflexion et mémoire d'expérience ; vous pouvez construire votre propre ensemble d'évaluation.
- Ordinateurs distants via un compagnon WebSocket ; canaux Telegram / Slack avec approbation des brouillons par défaut.
- Orchestration des tâches : découpage DAG, priorités, temporisation, pause / annulation.
- Proxys système ou personnalisés, détection automatique des capacités du modèle et un mode de coordonnées OCR pour les modèles texte seul.

## Captures d'écran

![Paramètres du navigateur](docs/screenshots/01-browser-settings.png)

*Paramètres du navigateur*

![Discussion et relecture de la trajectoire](docs/screenshots/02-chat-ready.png)

*Discussion et relecture de la trajectoire*

![Chronologie de relecture](docs/screenshots/03-replay-timeline.png)

*Chronologie de relecture*

![Démarrage de l'enseignement à partir d'une démonstration](docs/screenshots/04-teach-start.png)

*Démarrage de l'enseignement à partir d'une démonstration*

## Fonctionnalités

- Profils Chromium persistants (cookies / connexion) par assistant ; l'attachement CDP à un navigateur existant est aussi pris en charge.
- Prise en main et restitution, `ask_user`, relecture des trajectoires et compétences apprises d'une démonstration.
- Planification, réflexion et mémoire d'expérience ; vous pouvez constituer votre propre jeu d'évaluation.
- Ordinateurs distants via un compagnon WebSocket ; canaux Telegram / Slack avec approbation des brouillons par défaut.
- Orchestration des tâches : découpage en DAG, priorités, temporisation, pause / annulation.
- Proxys système ou personnalisés, détection automatique des capacités du modèle et un mode de coordonnées OCR pour les modèles texte seul.

## Prérequis

- Electron + Vite + React + TypeScript
- Playwright / Vitest (tests)

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm run dev          # développement
npm test             # Vitest
npm run build
npm run dist:win     # paquet Windows facultatif
```
Au premier lancement, terminez l'assistant en connectant et en testant un modèle compatible OpenAI. Les clés d'API restent dans le répertoire local de données utilisateur. Voir le README de l'arbre pour une liste complète des fonctions.

## Pile technique

- Electron + Vite + React + TypeScript
- Playwright / Vitest (tests)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

