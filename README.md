# Colorfly Studio

Colorfly Studio es un generador interactivo de paletas de colores desarrollado como proyecto integrador del Módulo 1 de Henry. Permite crear combinaciones de colores para explorar ideas de diseño de forma simple.

## Contexto académico

Este proyecto fue desarrollado como trabajo integrador del Módulo 1 de Henry, correspondiente a la Cohorte WebPT37.

## Funcionalidades

- Generación de paletas aleatorias.
- Selección de 6, 8 o 9 colores.
- Visualización de códigos en formato HEX o HSL.
- Bloqueo individual de colores para conservarlos al generar una nueva paleta.
- Copiado individual de cada código mediante el botón “Copiar”.
- Toast de confirmación con el mensaje “Color copiado”.
- Diseño responsive y navegación mediante teclado.

## Tecnologías

- HTML
- CSS
- JavaScript

## Decisiones técnicas

- Se utilizó HTML semántico para organizar el contenido y facilitar su comprensión.
- Los estilos se desarrollaron con CSS y media queries para adaptar la interfaz a diferentes tamaños de pantalla.
- La generación y visualización de los colores se realizó dinámicamente con JavaScript.
- Se utilizó un estado de bloqueo asociado a cada color para conservar los seleccionados durante una nueva generación.
- Se incorporó la API del portapapeles para copiar cada código y un toast como confirmación visual.

## Cómo utilizarlo localmente

1. Descarga o clona este repositorio.
2. Abre la carpeta del proyecto en Visual Studio Code.
3. Abre `index.html` con la extensión Live Server.
4. Selecciona la cantidad de colores y el formato que quieras usar.
5. Presiona “Generar paleta” para crear nuevos colores.
6. Usa el botón “Copiar” de cada tarjeta para guardar su código en el portapapeles.

## Despliegue en GitHub Pages

1. Subir el proyecto a un repositorio público de GitHub.
2. Abrir la sección `Settings` del repositorio.
3. Ingresar en `Pages`.
4. Seleccionar `Deploy from a branch`.
5. Elegir la rama `main` y la carpeta `/ (root)`.
6. Guardar la configuración y esperar a que GitHub publique la aplicación.

## Estructura del proyecto

- `index.html`: estructura principal de la página.
- `css/`: estilos y diseño responsive del proyecto.
- `js/`: lógica para generar y copiar los colores.
- `img/`: imágenes utilizadas en la página.
- `documentacion/`: documentación adicional del proyecto.

## Demostración

- GitHub Pages: [Ver Colorfly Studio publicado en GitHub Pages](https://leonardojaljal-dev.github.io/ProyectoM1_LeonardoJaljal/).
- Captura del proyecto: ![Captura de Colorfly Studio](img/captura-colorfly-studio.png)

## Autor

Leonardo Augusto Jaljal

Perfil de GitHub: https://github.com/leonardojaljal-dev

## Créditos

La fotografía del Cerro de los Siete Colores utilizada en el encabezado fue realizada por Héctor Pérez y fue obtenida de Pexels (https://www.pexels.com/@hector-perez-1148818/).
