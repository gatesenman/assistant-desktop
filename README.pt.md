# Assistant Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Assistente de IA de ambiente de trabalho multiagente que pode operar o seu computador

**0.8.0** · Um assistente de IA de ambiente de trabalho multiagente que pode operar o computador dia e noite. Funciona com qualquer API compatível com OpenAI. A IU está em chinês simplificado, com temas claro/escuro.

*Definições do navegador / Browser settings*

*Conversa e repetição de trajetórias / Chat and trajectory replay*

*Cronologia de repetição / Replay timeline*

*Início do ensino a partir de uma demonstração / Teach-from-demo start*

- Perfis Chromium persistentes (cookies / início de sessão) por assistente; a ligação CDP a um navegador existente também é suportada.
- Tomada de controlo e devolução, `ask_user`, repetição de trajetórias e competências aprendidas a partir de uma demonstração.
- Planeamento, reflexão e memória de experiência; pode construir o seu próprio conjunto de avaliação.
- Computadores remotos através de um companheiro WebSocket; canais Telegram / Slack com aprovação de rascunhos por predefinição.
- Orquestração de tarefas: divisão DAG, prioridades, recuo, pausa / cancelamento.
- Proxies do sistema ou personalizados, deteção automática das capacidades do modelo e um modo de coordenadas OCR para modelos só de texto.

## Capturas de ecrã

![Definições do navegador](docs/screenshots/01-browser-settings.png)

*Definições do navegador*

![Conversação e repetição da trajetória](docs/screenshots/02-chat-ready.png)

*Conversação e repetição da trajetória*

![Linha temporal de repetição](docs/screenshots/03-replay-timeline.png)

*Linha temporal de repetição*

![Início do ensino a partir de uma demonstração](docs/screenshots/04-teach-start.png)

*Início do ensino a partir de uma demonstração*

## Funcionalidades

- Perfis Chromium persistentes (cookies / início de sessão) por assistente; a ligação CDP a um navegador existente também é suportada.
- Tomada de controlo e devolução, `ask_user`, repetição de trajetórias e competências aprendidas a partir de uma demonstração.
- Planeamento, reflexão e memória experiencial; pode criar o seu próprio conjunto de avaliação.
- Computadores remotos através de um companheiro WebSocket; canais Telegram / Slack com aprovação de rascunhos por predefinição.
- Orquestração de tarefas: divisão em DAG, prioridades, recuo, pausa / cancelamento.
- Proxies do sistema ou personalizados, deteção automática das capacidades do modelo e um modo de coordenadas OCR para modelos só de texto.

## Requisitos

- Electron + Vite + React + TypeScript
- Playwright / Vitest (testes)

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm run dev          # desenvolvimento
npm test             # Vitest
npm run build
npm run dist:win     # pacote Windows opcional
```
Na primeira arranque, conclua o assistente ligando e testando um modelo compatível com OpenAI. As chaves de API permanecem no diretório local de dados do utilizador. Ver o README da árvore para uma lista completa de funções.

## Stack tecnológica

- Electron + Vite + React + TypeScript
- Playwright / Vitest (testes)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

