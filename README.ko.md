# Assistant Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

컴퓨터를 조작할 수 있는 다중 에이전트 데스크톱 AI 도우미

**0.8.0** · 컴퓨터를 밤낮으로 조작할 수 있는 다중 에이전트 데스크톱 AI 어시스턴트. 모든 OpenAI 호환 API와 동작합니다. UI는 간체 중국어이며 밝은/어두운 테마가 있습니다.

*브라우저 설정 / Browser settings*

*대화와 궤적 재생 / Chat and trajectory replay*

*재생 타임라인 / Replay timeline*

*데모에서 가르치기 시작 / Teach-from-demo start*

- 어시스턴트별 지속 Chromium 프로필(쿠키 / 로그인). 기존 브라우저에 CDP로 연결하는 것도 지원합니다.
- 인수와 반납, `ask_user`, 궤적 재생, 데모에서 기술 만들기.
- 계획, 성찰, 경험 메모리. 자신만의 평가 집합을 만들 수 있습니다.
- WebSocket 동반자를 통한 원격 컴퓨터. Telegram / Slack 채널은 기본적으로 초안 승인이 있습니다.
- 작업 조율: DAG 분할, 우선순위, 백오프, 일시 중지 / 취소.
- 시스템 또는 사용자 지정 프록시, 모델 능력 자동 감지, 텍스트 전용 모델을 위한 OCR 좌표 모드.

## 스크린샷

![브라우저 설정](docs/screenshots/01-browser-settings.png)

*브라우저 설정*

![채팅과 궤적 재생](docs/screenshots/02-chat-ready.png)

*채팅과 궤적 재생*

![재생 타임라인](docs/screenshots/03-replay-timeline.png)

*재생 타임라인*

![데모에서 가르치기 시작](docs/screenshots/04-teach-start.png)

*데모에서 가르치기 시작*

## 기능

- 어시스턴트별 지속 Chromium 프로필(쿠키 / 로그인). 기존 브라우저에 CDP로 연결하는 것도 지원합니다.
- 인수와 반납, `ask_user`, 궤적 재생, 데모에서 기술 만들기.
- 계획, 성찰, 경험 메모리. 자체 평가 세트를 만들 수 있습니다.
- WebSocket 동반자를 통한 원격 컴퓨터. Telegram / Slack 채널은 기본적으로 초안 승인이 있습니다.
- 작업 오케스트레이션: DAG 분할, 우선순위, 백오프, 일시 중지 / 취소.
- 시스템 또는 사용자 지정 프록시, 모델 능력 자동 감지, 텍스트 전용 모델을 위한 OCR 좌표 모드.

## 요구 사항

- Electron + Vite + React + TypeScript
- Playwright / Vitest(테스트)

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm run dev          # 개발
npm test             # Vitest
npm run build
npm run dist:win     # 선택적 Windows 패키지
```
처음 실행할 때 OpenAI 호환 모델을 연결하고 시험하여 마법사를 완료하세요. API 키는 로컬 사용자 데이터 디렉터리에 남습니다. 전체 기능 목록은 트리 안의 README를 보세요.

## 기술 스택

- Electron + Vite + React + TypeScript
- Playwright / Vitest(테스트)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

