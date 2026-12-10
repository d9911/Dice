# Dice Roller

<img src="src/img/dice.svg" alt="Dice Roller icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap 5.1.3](https://img.shields.io/badge/Bootstrap-5.1.3-7952B3?logo=bootstrap&logoColor=white)
![Random Web Crypto API](https://img.shields.io/badge/Random-Web%20Crypto%20API-2E7D32)
![Input Device Motion](https://img.shields.io/badge/Input-Device%20Motion-555555)
[![Check](https://github.com/d9911/Dice/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/Dice/actions/workflows/check.yml)

Браузерный бросатель виртуальных игральных костей с анимированными гранями.

**Онлайн:** [dice.d9911.org](https://dice.d9911.org/)

![Интерфейс Dice Roller](docs/screenshot.png)

## Возможности

- Бросает от двух до пяти шестигранных костей с помощью `crypto.getRandomValues()`.
- Анимирует каждую грань кости после броска.
- Может включать жест двойного встряхивания для броска на поддерживаемых мобильных устройствах по HTTPS.
- Поддерживает светлую и тёмную темы, а также английский, испанский и русский интерфейс.

## Локальный запуск

Это статический сайт. В корне репозитория запустите любой статический HTTP-сервер, например:

```bash
python3 -m http.server 8000
```

Затем откройте [http://localhost:8000](http://localhost:8000). Страница загружает CSS Bootstrap 5.1.3 с jsDelivr, поэтому локальное оформление требует сетевого доступа к этому CDN. Доступ к датчику движения требует HTTPS, когда этого требует браузер.

## Структура

```text
index.html              разметка приложения
src/css/style.css       стили интерфейса
src/script/app.js       логика костей, движения, темы и языка
src/img/                иконки и ресурсы костей
src/manifest.webmanifest манифест веб-приложения
package.json            зависимости разработки и метаданные пакета
```

## Технологии

HTML, CSS, JavaScript, CSS Bootstrap 5.1.3 через jsDelivr, Web Crypto API, Device Motion API и Web Storage API.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## Лицензия

Полные условия — в файле [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
