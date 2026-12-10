# Dice Roller

<img src="src/img/dice.svg" alt="Dice Roller icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap 5.1.3](https://img.shields.io/badge/Bootstrap-5.1.3-7952B3?logo=bootstrap&logoColor=white)
![Random Web Crypto API](https://img.shields.io/badge/Random-Web%20Crypto%20API-2E7D32)
![Input Device Motion](https://img.shields.io/badge/Input-Device%20Motion-555555)
[![Check](https://github.com/d9911/Dice/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/Dice/actions/workflows/check.yml)

A browser-based virtual dice roller with animated dice faces.

**Live:** [dice.d9911.org](https://dice.d9911.org/)

![Dice Roller interface](docs/screenshot.png)

## Features

- Rolls from two to five six-sided dice using `crypto.getRandomValues()`.
- Animates every dice face after a roll.
- Can enable a double-shake gesture on supported HTTPS mobile devices to roll the dice.
- Provides light and dark themes and English, Spanish, and Russian interface translations.

## Run locally

This is a static site. From the repository root, serve the files with any static HTTP server, for example:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). The page loads Bootstrap 5.1.3 CSS from jsDelivr, so local styling requires network access to that CDN. Device-motion access requires HTTPS when the browser enforces it.

## Structure

```text
index.html              application markup
src/css/style.css       interface styles
src/script/app.js       dice, motion, theme, and language logic
src/img/                icons and dice assets
src/manifest.webmanifest web app manifest
package.json            development dependencies and package metadata
```

## Technologies

HTML, CSS, JavaScript, Bootstrap 5.1.3 CSS via jsDelivr, Web Crypto API, Device Motion API, and Web Storage API.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
