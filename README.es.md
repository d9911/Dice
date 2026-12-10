# Dice Roller

<img src="src/img/dice.svg" alt="Dice Roller icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap 5.1.3](https://img.shields.io/badge/Bootstrap-5.1.3-7952B3?logo=bootstrap&logoColor=white)
![Random Web Crypto API](https://img.shields.io/badge/Random-Web%20Crypto%20API-2E7D32)
![Input Device Motion](https://img.shields.io/badge/Input-Device%20Motion-555555)
[![Check](https://github.com/d9911/Dice/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/Dice/actions/workflows/check.yml)

Un lanzador de dados virtuales en el navegador con caras de dados animadas.

**En línea:** [dice.d9911.org](https://dice.d9911.org/)

![Interfaz de Dice Roller](docs/screenshot.png)

## Funciones

- Lanza de dos a cinco dados de seis caras mediante `crypto.getRandomValues()`.
- Anima cada cara de dado después de un lanzamiento.
- Puede activar un gesto de doble agitación en dispositivos móviles compatibles con HTTPS para lanzar los dados.
- Ofrece temas claro y oscuro y traducciones de interfaz en inglés, español y ruso.

## Ejecución local

Es un sitio estático. Desde la raíz del repositorio, sirve los archivos con cualquier servidor HTTP estático; por ejemplo:

```bash
python3 -m http.server 8000
```

Después abre [http://localhost:8000](http://localhost:8000). La página carga CSS de Bootstrap 5.1.3 desde jsDelivr; por ello, el estilo local requiere acceso de red a ese CDN. El acceso al movimiento del dispositivo requiere HTTPS cuando el navegador lo exige.

## Estructura

```text
index.html              marcado de la aplicación
src/css/style.css       estilos de la interfaz
src/script/app.js       lógica de dados, movimiento, tema e idioma
src/img/                iconos y recursos de dados
src/manifest.webmanifest manifiesto de aplicación web
package.json            dependencias de desarrollo y metadatos del paquete
```

## Tecnologías

HTML, CSS, JavaScript, CSS de Bootstrap 5.1.3 mediante jsDelivr, Web Crypto API, Device Motion API y Web Storage API.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## Licencia

Lee los términos completos en [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
