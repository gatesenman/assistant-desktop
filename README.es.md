# Assistant Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Asistente de IA de escritorio multiagente que puede operar su ordenador

**0.8.0** · Un asistente de IA de escritorio multiagente que puede operar el ordenador las veinticuatro horas. Funciona con cualquier API compatible con OpenAI. La IU está en chino simplificado, con temas claro/oscuro.

*Ajustes del navegador / Browser settings*

*Chat y repetición de trayectorias / Chat and trajectory replay*

*Cronología de repetición / Replay timeline*

*Inicio de enseñanza desde una demostración / Teach-from-demo start*

- Perfiles persistentes de Chromium (cookies / inicio de sesión) por asistente; también se admite la conexión CDP a un navegador existente.
- Toma de control y devolución, `ask_user`, repetición de trayectorias y habilidades aprendidas de una demostración.
- Planificación, reflexión y memoria experiencial; puede construir su propio conjunto de evaluación.
- Ordenadores remotos a través de un compañero WebSocket; canales de Telegram / Slack con aprobación de borradores por defecto.
- Orquestación de tareas: división DAG, prioridades, espera, pausa / cancelación.
- Proxies del sistema o personalizados, detección automática de capacidades del modelo y un modo de coordenadas OCR para modelos solo de texto.

## Capturas de pantalla

![Ajustes del navegador](docs/screenshots/01-browser-settings.png)

*Ajustes del navegador*

![Chat y repetición de la trayectoria](docs/screenshots/02-chat-ready.png)

*Chat y repetición de la trayectoria*

![Línea de tiempo de repetición](docs/screenshots/03-replay-timeline.png)

*Línea de tiempo de repetición*

![Inicio de enseñar desde una demostración](docs/screenshots/04-teach-start.png)

*Inicio de enseñar desde una demostración*

## Funciones

- Perfiles persistentes de Chromium (cookies / inicio de sesión) por asistente; también se admite la conexión CDP a un navegador existente.
- Toma de control y devolución, `ask_user`, repetición de trayectorias y habilidades aprendidas de una demostración.
- Planificación, reflexión y memoria experiencial; puede crear su propio conjunto de evaluación.
- Ordenadores remotos a través de un compañero WebSocket; canales de Telegram / Slack con aprobación de borradores por defecto.
- Orquestación de tareas: división en DAG, prioridades, espera progresiva, pausa / cancelación.
- Proxies del sistema o personalizados, detección automática de capacidades del modelo y un modo de coordenadas OCR para modelos solo de texto.

## Requisitos

- Electron + Vite + React + TypeScript
- Playwright / Vitest (pruebas)

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm run dev          # desarrollo
npm test             # Vitest
npm run build
npm run dist:win     # paquete Windows opcional
```
En el primer arranque, complete el asistente conectando y probando un modelo compatible con OpenAI. Las claves de API permanecen en el directorio local de datos de usuario. Véase el README del árbol para una lista completa de funciones.

## Stack tecnológico

- Electron + Vite + React + TypeScript
- Playwright / Vitest (pruebas)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.
