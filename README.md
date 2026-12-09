# KRONIKA — Archivo cultural independiente

**Estado: borrador funcional de desarrollo, no entrega final.**

Propuesta de archivo digital sobre la memoria visual, con recorridos por cine, memoria y territorio, y fotografía urbana. Público propuesto: personas interesadas en cultura visual, cine y patrimonio urbano. Confirmar que la temática no coincide con el TP2 antes de continuar.

- Estudiante: Luciano Escobar (confirmar datos)
- Materia: Informática General 2026
- Carrera: Artes Multimediales — Universidad Nacional de las Artes
- Sitio publicado: pendiente
- PDF de documentación: pendiente
- Presentación visual: pendiente

## Cómo abrirlo

1. Descomprimir la carpeta `kronika_final` y abrirla en Visual Studio Code.
2. Abrir `index.html` con Live Server. También se puede iniciar un servidor desde la carpeta con `python -m http.server 8000` y abrir `http://localhost:8000`.
3. Mantener conexión a internet para cargar Bootstrap, jQuery y consultar la API.
4. Crear un repositorio público propio y registrar las etapas y cambios reales mediante commits. No inventar historial ni entregar todo como un único commit.

## Tecnologías y organización

- HTML5 semántico con `lang="es"` y codificación `UTF-8`.
- CSS externo personalizado (`css/estilos.css`) y grilla responsive de Bootstrap 5.3.8: `container`, `row`, `col-md-*`, `col-lg-*`, `g-4`.
- JavaScript sin framework de aplicación. Se usan arrays, objetos, funciones, ciclos, condicionales, eventos y DOM.
- jQuery 3.7.1 se usa solo en `archivo.html` para gestionar los filtros y eventos delegados de botones creados dinámicamente. La elección toma como referencia la Clase 23 de la cátedra; se puede revisar si se prefiere otra librería.
- MediaWiki Action API: consulta pública con `fetch`, `async`, `await`, JSON y creación de nodos del DOM. La documentación oficial es https://www.mediawiki.org/wiki/API:Search. Se solicitan hasta seis resultados por tema y se usan título, fragmento y pageid. Se contemplan respuestas vacías y errores de red.
- Formspree: método POST con FormData y respuesta JSON. Documentación: https://help.formspree.io/articles/building-your-form/building-an-html-form. Requiere configuración real y prueba de recepción.

## Páginas

- `index.html`: portada, manifiesto y recorridos.
- `archivo.html`: seis registros seleccionados, categorías, fichas ampliadas y navegación entre registros filtrados.
- `explorar.html`: consulta a Wikipedia en español para ampliar el tema.
- `juego.html`: desafío de seis preguntas visuales con puntuación, devolución y reinicio.
- `contacto.html`: formulario con validación y envío preparado.
- `creditos.html`: datos académicos, tecnologías y declaración inicial del uso de IA.

## Pendientes imprescindibles

### Fotografías y curaduría

Se incorporaron seis imágenes aportadas por el estudiante en formato WebP. Completar la autoría, las fuentes originales, las licencias o permisos y la localización de las dos fotografías urbanas. Confirmar especialmente la procedencia de Plan B y los derechos de las imágenes base.

### Formulario de contacto

1. Crear un formulario en https://formspree.io/ con el correo que se quiera utilizar para recibir mensajes.
2. Copiar su endpoint público, con formato `https://formspree.io/f/IDENTIFICADOR`, y reemplazar `https://formspree.io/f/REEMPLAZAR_ID` en `contacto.html`.
3. Configurar y verificar el correo en el panel de Formspree; probar un mensaje real desde el sitio publicado y comprobar que llega. No subir contraseñas ni claves privadas al repositorio.
4. Si todavía no hay endpoint, el código evita el envío y muestra un aviso. No afirma que haya enviado el mensaje.

## Verificación antes de rendir

Consultar `documentacion/guia-proceso.md`. No marcar pruebas que no se hayan realizado. Validar cada HTML en https://validator.w3.org/nu/ y el CSS propio en https://jigsaw.w3.org/css-validator/. Revisar consola, teclado, teléfono, escritorio, red, rutas y envío real. Publicar con GitHub Pages o Netlify, y completar los enlaces reales de este README. Entregar el PDF y la presentación visual en el repositorio y los enlaces en EVAed según la consigna.

## Uso de IA (declaración inicial, ampliar al finalizar)

ChatGPT asistió con una propuesta inicial de identidad, arquitectura del sitio y generación de archivos HTML, CSS y JavaScript. Este borrador requiere revisión, comprensión y modificaciones por parte del estudiante. Registrar los aportes aceptados, cambios, errores, descartes, limitaciones, decisiones propias y pruebas realizadas; no afirmar actividades que aún no sucedieron.
