English | [Español](README.es.md) | [Русский](README.ru.md)

# Dice Roller

A browser-based virtual dice roller with animated dice faces.

## Web address

[dice.d9911.org](https://dice.d9911.org/)

## Features

- Rolls from two to five six-sided dice using `crypto.getRandomValues()`.
- Animates every dice face after a roll.
- Can enable a double-shake gesture on supported HTTPS mobile devices to roll the dice.
- Provides light and dark themes and English, Spanish, and Russian interface translations.

## Usage

1. Select the number of dice.
2. Choose **Roll dice**.
3. Optionally enable the shake control and shake a supported phone twice.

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

## License

Distribution terms are provided in [LICENSE](LICENSE).

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)).
