# Dice Roller

<img src="../src/img/dice.svg" alt="Dice Roller icon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Random Web Crypto API](https://img.shields.io/badge/Random-Web%20Crypto%20API-2E7D32)
![Input Device Motion](https://img.shields.io/badge/Input-Device%20Motion-555555)
[![Check](https://github.com/d9911/Dice/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/Dice/actions/workflows/check.yml)

Un lanzador de dados virtuales en el navegador con caras de dados animadas.

**En línea:** [dice.d9911.org](https://dice.d9911.org/)

![Interfaz de Dice Roller](screenshot.png)

## Funciones

- Lanza de uno a seis dados de seis caras mediante `crypto.getRandomValues()`.
- Hace girar dados 3D y muestra la suma del lanzamiento.
- Puede activar un gesto de doble agitación en dispositivos móviles compatibles con HTTPS para lanzar los dados.
- Ofrece temas claro y oscuro y traducciones de interfaz en inglés, español y ruso.

## Ejecución local

Es un sitio estático hecho con módulos ES, por lo que necesita un servidor HTTP; no funciona al abrir el archivo directamente. Con Node.js 22 o posterior:

```bash
npm run dev     # Wrangler con las cabeceras de producción
npm run check   # sintaxis y referencias a archivos locales
npm test        # pruebas del dominio
```

Sin Node.js, ejecute `python3 -m http.server 8000` y abra [http://localhost:8000](http://localhost:8000). Los navegadores solo permiten el sensor de movimiento por HTTPS o en localhost.

## Estructura

```text
wrangler.jsonc            configuración de publicación en Cloudflare
index.html                marcado y metadatos
src/                      código de la aplicación
  app/                    punto de entrada que conecta las funciones y estilos globales
  features/
    dice/                 domain → infrastructure → ui
    shake/                domain → infrastructure → ui
    city/                 la ciudad de líneas del fondo
    language/             domain, locales, ui
    theme/
  shared/                 acceso a localStorage, año actual
  img/                    iconos
  fonts/                  fuente Tektur (SIL OFL 1.1)
```

`domain` contiene reglas sin API del navegador y está cubierto por pruebas. Las funciones no se importan entre sí; las conecta `src/app/main.js`. La página carga estos módulos directamente, sin compilación.

## Tecnologías

HTML, CSS, JavaScript, Web Crypto API, Device Motion API y Web Storage API.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2021–2026.

## Licencia

Lee los términos completos en [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
