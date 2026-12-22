# Dice Roller

<img src="../src/img/dice.svg" alt="Dice Roller icon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Random Web Crypto API](https://img.shields.io/badge/Random-Web%20Crypto%20API-2E7D32)
![Input Device Motion](https://img.shields.io/badge/Input-Device%20Motion-555555)
[![Check](https://github.com/d9911/Dice/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/Dice/actions/workflows/check.yml)

Браузерный бросатель виртуальных игральных костей с анимированными гранями.

**Онлайн:** [dice.d9911.org](https://dice.d9911.org/)

![Интерфейс Dice Roller](screenshot.png)

## Возможности

- Бросает от одной до шести шестигранных костей с помощью `crypto.getRandomValues()`.
- Вращает трёхмерные кости и показывает сумму броска.
- Может включать жест двойного встряхивания для броска на поддерживаемых мобильных устройствах по HTTPS.
- Поддерживает светлую и тёмную темы, а также английский, испанский и русский интерфейс.

## Локальный запуск

Это статический сайт на ES-модулях, поэтому ему нужен HTTP-сервер: открыть файл напрямую не получится. С Node.js 22 или новее:

```bash
npm run dev     # Wrangler с боевыми заголовками
npm run check   # синтаксис и ссылки на локальные файлы
npm test        # тесты доменной логики
```

Без Node.js выполните `python3 -m http.server 8000` и откройте [http://localhost:8000](http://localhost:8000). Доступ к датчику движения браузеры дают только по HTTPS или на localhost.

## Структура

```text
wrangler.jsonc            настройки публикации в Cloudflare
index.html                разметка и метаданные
src/                      код приложения
  app/                    точка входа, соединяющая функции, и общие стили
  features/
    dice/                 domain → infrastructure → ui
    shake/                domain → infrastructure → ui
    city/                 город из линий на фоне
    language/             domain, locales, ui
    theme/
  shared/                 доступ к localStorage, текущий год
  img/                    иконки
  fonts/                  шрифт Tektur (SIL OFL 1.1)
```

В `domain` лежат правила без браузерных API, они покрыты тестами. Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает эти модули напрямую, без сборки.

## Технологии

HTML, CSS, JavaScript, Web Crypto API, Device Motion API и Web Storage API.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2021–2026.

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
