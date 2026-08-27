[English](README.md) | Español | [Русский](README.ru.md)

# Dice Roller

Un lanzador de dados virtuales en el navegador con caras de dados animadas.

## Dirección web

[dice.d9911.org](https://dice.d9911.org/)

## Funciones

- Lanza de dos a cinco dados de seis caras mediante `crypto.getRandomValues()`.
- Anima cada cara de dado después de un lanzamiento.
- Puede activar un gesto de doble agitación en dispositivos móviles compatibles con HTTPS para lanzar los dados.
- Ofrece temas claro y oscuro y traducciones de interfaz en inglés, español y ruso.

## Uso

1. Selecciona el número de dados.
2. Elige **Lanzar dados**.
3. Opcionalmente activa el control de agitación y agita dos veces un teléfono compatible.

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

## Licencia

Los términos de distribución se indican en [LICENSE](LICENSE).

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)).
