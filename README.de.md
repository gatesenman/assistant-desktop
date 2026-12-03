# Assistant Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Multi-Agenten-Desktop-KI-Assistent, der Ihren Rechner bedienen kann

**0.8.0** · Ein Multi-Agenten-Desktop-KI-Assistent, der den Computer rund um die Uhr bedienen kann. Arbeitet mit jeder OpenAI-kompatiblen API. Die Oberfläche ist vereinfachtes Chinesisch, mit hellen/dunklen Themen.

*Browsereinstellungen / Browser settings*

*Chat und Verlaufswiedergabe / Chat and trajectory replay*

*Wiedergabezeitlinie / Replay timeline*

*Start des Lehrens aus einer Demonstration / Teach-from-demo start*

- Dauerhafte Chromium-Profile (Cookies / Anmeldung) je Assistent; CDP-Anbindung an einen vorhandenen Browser wird ebenfalls unterstützt.
- Übernahme und Rückgabe, `ask_user`, Verlaufswiedergabe und aus einer Demonstration gelernte Fähigkeiten.
- Planung, Reflexion und Erfahrungsgedächtnis; Sie können Ihren eigenen Bewertungssatz aufbauen.
- Entfernte Computer über einen WebSocket-Begleiter; Telegram- / Slack-Kanäle mit Entwurfsfreigabe standardmäßig.
- Aufgabenorchestrierung: DAG-Teilung, Prioritäten, Zurückweichen, Pause / Abbruch.
- System- oder benutzerdefinierte Proxys, automatische Erkennung der Modellfähigkeiten und ein OCR-Koordinatenmodus für reine Textmodelle.

## Screenshots

![Browsereinstellungen](docs/screenshots/01-browser-settings.png)

*Browsereinstellungen*

![Chat und Verlaufswiederholung](docs/screenshots/02-chat-ready.png)

*Chat und Verlaufswiederholung*

![Wiederholungszeitlinie](docs/screenshots/03-replay-timeline.png)

*Wiederholungszeitlinie*

![Start des Lehrens aus einer Demonstration](docs/screenshots/04-teach-start.png)

*Start des Lehrens aus einer Demonstration*

## Funktionen

- Dauerhafte Chromium-Profile (Cookies / Anmeldung) je Assistent; CDP-Anbindung an einen vorhandenen Browser wird ebenfalls unterstützt.
- Übernahme und Rückgabe, `ask_user`, Verlaufswiedergabe und aus einer Demonstration gelernte Fähigkeiten.
- Planung, Reflexion und Erfahrungsspeicher; Sie können einen eigenen Bewertungssatz erstellen.
- Entfernte Computer über einen WebSocket-Begleiter; Telegram- / Slack-Kanäle mit Entwurfsfreigabe standardmäßig.
- Aufgabenorchestrierung: DAG-Aufteilung, Prioritäten, Backoff, Pause / Abbruch.
- System- oder benutzerdefinierte Proxys, automatische Erkennung der Modellfähigkeiten und ein OCR-Koordinatenmodus für reine Textmodelle.

## Voraussetzungen

- Electron + Vite + React + TypeScript
- Playwright / Vitest (Tests)

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm run dev          # Entwicklung
npm test             # Vitest
npm run build
npm run dist:win     # optionales Windows-Paket
```
Beim ersten Start schließen Sie den Assistenten ab, indem Sie ein OpenAI-kompatibles Modell verbinden und prüfen. API-Schlüssel bleiben im lokalen Benutzerdatenverzeichnis. Siehe das README im Baum für eine vollständige Funktionsliste.

## Technik

- Electron + Vite + React + TypeScript
- Playwright / Vitest (Tests)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.
