# Dice Roller

<img src="src/img/dice.svg" alt="Dice Roller icon" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Random Web Crypto API](https://img.shields.io/badge/Random-Web%20Crypto%20API-2E7D32)
![Input Device Motion](https://img.shields.io/badge/Input-Device%20Motion-555555)
[![Check](https://github.com/d9911/Dice/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/Dice/actions/workflows/check.yml)

A browser-based virtual dice roller with animated dice faces.

**Live:** [dice.d9911.org](https://dice.d9911.org/)

![Dice Roller interface](docs/screenshot.png)

## Features

- Rolls from one to six six-sided dice using `crypto.getRandomValues()`.
- Tumbles 3D dice and shows the sum of the roll.
- Can enable a double-shake gesture on supported HTTPS mobile devices to roll the dice.
- Provides light and dark themes and English, Spanish, and Russian interface translations.

## Run locally

This is a static site made of ES modules, so it needs an HTTP server; opening the file directly does not work. With Node.js 22 or later:

```bash
npm run dev     # Wrangler with the production headers
npm run check   # syntax and local file references
npm test        # domain tests
```

Without Node.js, run `python3 -m http.server 8000` and open [http://localhost:8000](http://localhost:8000). Browsers allow device-motion access only over HTTPS or on localhost.

## Structure

```text
wrangler.jsonc            Cloudflare deployment settings
index.html                markup and metadata
src/                      application code
  app/                    entry point that connects the features, global styles
  features/
    dice/                 domain → infrastructure → ui
    shake/                domain → infrastructure → ui
    city/                 the line city behind the page
    language/             domain, locales, ui
    theme/
  shared/                 localStorage access, current year
  img/                    icons
  fonts/                  Tektur font (SIL OFL 1.1)
```

`domain` holds rules without browser APIs and is covered by tests. Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step.

## Technologies

HTML, CSS, JavaScript, Web Crypto API, Device Motion API, and Web Storage API.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2021–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
