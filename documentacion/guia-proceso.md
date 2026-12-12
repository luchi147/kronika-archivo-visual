# Guía de proceso — KRONIKA

Luciano Escobar · Informática General 2026 · Artes Multimediales · UNA

Este archivo resume el desarrollo del sitio y las decisiones que fui tomando durante el proceso. La documentación completa se encuentra en el PDF del proyecto.

## 1. Investigación y propuesta comunicacional

KRONIKA surge de mi emprendimiento de cuadros e intervenciones gráficas. Para el final decidí llevar esa identidad a un archivo visual digital, en lugar de hacer una tienda online.

- Tema: memoria, cine, territorio y fotografía urbana.
- Objetivo principal: crear un espacio para explorar imágenes y conocer su contexto.
- Objetivos secundarios: organizar las obras por categoría, ampliar la información y proponer una experiencia de observación a través de un juego.
- Público: personas interesadas en el cine, la fotografía, el arte y la cultura visual.

## 2. Arquitectura de la información

El menú principal permite acceder a las seis páginas del sitio:

| Página | Archivo | Contenido |
|---|---|---|
| Inicio | `index.html` | Presentación del proyecto y accesos a las secciones. |
| Archivo | `archivo.html` | Galería de seis obras, filtros y fichas individuales. |
| Explorar | `explorar.html` | Consulta de artículos relacionados con las obras. |
| Desafío | `juego.html` | Juego Entrenar la mirada. |
| Contacto | `contacto.html` | Formulario para consultas y sugerencias. |
| Créditos | `creditos.html` | Datos del estudiante, la materia y la universidad. |

La colección se organiza en tres categorías: memoria y territorio, cine y fotografía urbana. Seleccioné Elefante Blanco, Partenón de Libros, Plan B, Funny Games, La ciudad despierta y Vidas detrás del vidrio. Las fotografías urbanas son propias; la colección también incluye intervenciones gráficas e imágenes vinculadas al cine. Los textos de las fichas se desarrollaron para el proyecto y los artículos de Explorar provienen de Wikipedia en español.

## 3. Diseño de interfaz

La estética parte de la identidad de KRONIKA: fondo crudo, texto oscuro, detalles en rojo ladrillo y una grilla editorial. Utilicé títulos grandes, textos sencillos y líneas divisorias para ordenar la información.

Durante el desarrollo cambié la distribución de la galería porque las imágenes horizontales quedaban rodeadas de demasiado espacio vacío. La versión actual presenta cuatro obras verticales y dos horizontales en escritorio, respetando sus proporciones. También simplifiqué las fichas y los créditos para evitar información innecesaria.

El desafío pasó de reconocer títulos a interpretar los recursos visuales de las obras. Los bocetos y las capturas permiten mostrar la organización de las páginas y el resultado del diseño.

## 4. Desarrollo técnico

- HTML5: estructura y contenido de las seis páginas.
- CSS: estilos propios, jerarquía visual y adaptación a diferentes pantallas.
- Bootstrap: grilla responsive y organización de columnas.
- JavaScript: galería, juego, consultas a la API y validación del formulario.
- jQuery: manejo de eventos en la galería.
- Git y GitHub: registro de las distintas etapas del desarrollo.

### Galería

`js/archivo.js` contiene un array de objetos con los datos de las obras. A partir de esos datos se generan los registros, se aplican los filtros y se muestran las fichas individuales con navegación entre obras.

### Juego

`js/juego.js` contiene las seis preguntas sobre color, composición, iluminación y otros recursos visuales. El juego controla el progreso, suma un punto por respuesta correcta, explica las respuestas y permite volver a empezar.

### API

`js/api.js` consulta MediaWiki Action API mediante `fetch`, `async` y `await`. La respuesta se procesa en formato JSON para mostrar títulos, fragmentos de texto y enlaces a los artículos. Si no hay resultados o falla la consulta, se muestra un mensaje y se permite volver a intentar.

Documentación de la API: https://www.mediawiki.org/wiki/API:Main_page/es

### Formulario

`js/contacto.js` controla los datos ingresados y muestra mensajes cuando los campos no son válidos. El formulario utiliza Formspree para enviar los mensajes al correo electrónico. Comprobé el envío con un mensaje de prueba y recibí el correo correspondiente.

## 5. Pruebas, mejoras y uso de IA

| Prueba | Resultado |
|---|---|
| Navegación y galería | Revisadas durante el desarrollo. |
| Juego | Revisado con la nueva dinámica de seis preguntas. |
| API | Se obtuvieron resultados reales para los seis temas disponibles. Algunas búsquedas devuelven artículos poco relacionados. |
| Formulario | Se comprobaron los mensajes de error con campos vacíos y la recepción real de un correo. |
| Responsive | Se revisaron las páginas en escritorio, tamaño intermedio y móvil. No se observaron elementos cortados en la prueba móvil. |
| HTML | Los seis archivos quedaron validados sin errores. |
| CSS | Validado sin errores; presentó dos advertencias. |
| Pruebas con otros usuarios | Falta registrar resultados específicos de participantes. |
| Publicación | Falta confirmar la versión publicada y sus enlaces. |

### Correcciones realizadas

- Ajuste de la grilla para respetar las proporciones de las obras.
- Simplificación de las fichas y de la página de créditos.
- Rediseño del juego y reducción del tamaño de las imágenes dentro del desafío.
- Incorporación de `role="group"` al grupo de filtros y de un texto inicial al encabezado de la ficha para resolver las observaciones del validador HTML.
- Configuración del envío mediante Formspree.

### Uso de inteligencia artificial

Utilicé ChatGPT para organizar el proyecto, generar código, desarrollar funcionalidades y resolver errores. Fui seleccionando las imágenes, tomando decisiones de diseño, aplicando cambios y probando el sitio. Algunas propuestas iniciales no coincidían con la estética que buscaba, por lo que fui corrigiéndolas.Las propuestas y el código se revisaron durante el desarrollo; las pruebas en el navegador fueron necesarias para comprobar su funcionamiento.

## Registro del desarrollo

Las primeras versiones se desarrollaron de manera local y luego se fueron incorporando a GitHub mediante commits. Las etapas del proyecto fueron:

1. Estructura inicial del sitio.
2. Rediseño de la página de inicio.
3. Incorporación de la colección visual.
4. Mejora de la grilla de la galería.
5. Simplificación de las fichas interactivas.
6. Rediseño del juego.
7. Simplificación de los créditos.
8. Correcciones finales de HTML y configuración del formulario.
9. Documentación y presentación del proyecto.

Estas etapas describen los cambios del proyecto; el historial de GitHub registra cuándo se incorporó cada versión al repositorio.
