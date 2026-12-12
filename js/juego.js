// Cada objeto contiene una obra, una pregunta y su respuesta correcta.
const preguntas = [
    {
        "imagen": "img/elefante-blanco.webp",
        "obra": "001 / Elefante Blanco",
        "alt": "Edificio gris sobre fondo azul con un rectángulo rojo superpuesto.",
        "pista": "¿Qué recurso hace que el rectángulo rojo destaque sobre el edificio?",
        "opciones": [
            "Contraste cromático",
            "Simetría perfecta",
            "Ausencia de color"
        ],
        "correcta": 0,
        "explicacion": "El rojo contrasta con el azul y la fotografía en blanco y negro, creando un punto de atención."
    },
    {
        "imagen": "img/partenon-de-libros.webp",
        "obra": "002 / Partenón de Libros",
        "alt": "Fotografía en blanco y negro de una estructura de libros sobre un amplio fondo naranja.",
        "pista": "¿Qué recurso predomina alrededor de la estructura?",
        "opciones": [
            "Una textura de líneas diagonales",
            "Un amplio espacio negativo",
            "Una acumulación de figuras en todo el fondo"
        ],
        "correcta": 1,
        "explicacion": "El fondo naranja deja un amplio espacio libre que concentra la atención en la estructura."
    },
    {
        "imagen": "img/plan-b.webp",
        "obra": "003 / Plan B",
        "alt": "Dos hombres recostados en el borde inferior de una imagen predominantemente oscura.",
        "pista": "¿Dónde se concentra la información visual de la imagen?",
        "opciones": [
            "En el centro geométrico",
            "En los bordes superiores",
            "En la parte inferior"
        ],
        "correcta": 2,
        "explicacion": "La escena está desplazada hacia abajo: la oscuridad domina el resto de la composición."
    },
    {
        "imagen": "img/funny-games.webp",
        "obra": "004 / Funny Games",
        "alt": "Mesa clara y sillas en una escena oscura con texto en el sector superior e izquierdo.",
        "pista": "¿Qué recurso dirige la mirada hacia la mesa?",
        "opciones": [
            "El contraste entre claro y oscuro",
            "La repetición de colores saturados",
            "Un encuadre circular"
        ],
        "correcta": 0,
        "explicacion": "La mesa clara se distingue del entorno oscuro y se convierte en un foco visual."
    },
    {
        "imagen": "img/ciudad-despierta.webp",
        "obra": "005 / La ciudad despierta",
        "alt": "Edificios nocturnos con luces azules y ventanas de luz cálida.",
        "pista": "¿Qué contraste de iluminación se observa en los edificios?",
        "opciones": [
            "Solo tonos neutros",
            "Luces frías y cálidas",
            "Solo luz natural"
        ],
        "correcta": 1,
        "explicacion": "El azul de un edificio contrasta con los tonos cálidos de las ventanas y otras fachadas."
    },
    {
        "imagen": "img/vida-detras-del-vidrio.webp",
        "obra": "006 / Vidas detrás del vidrio",
        "alt": "Fachada oscura con filas de ventanas rectangulares y algunas luces amarillas.",
        "pista": "¿Qué recurso organiza visualmente la fachada?",
        "opciones": [
            "Una composición radial",
            "Una figura central aislada",
            "La repetición de formas rectangulares"
        ],
        "correcta": 2,
        "explicacion": "La repetición de ventanas produce ritmo visual; las luces interrumpen ese patrón."
    }
];

let actual = 0;
let puntos = 0;
let estado = 'inicio';
const pregunta = document.getElementById('pregunta');
const imagenPregunta = document.getElementById('imagen-pregunta');
const obraPregunta = document.getElementById('obra-pregunta');
const progreso = document.getElementById('progreso');
const barra = document.getElementById('avance-juego');
const introduccion = document.getElementById('introduccion-juego');
const opciones = document.getElementById('opciones');
const respuesta = document.getElementById('respuesta');
const avanzar = document.getElementById('avanzar');

function mostrarPregunta() {
    estado = 'pregunta';
    const datos = preguntas[actual];
    progreso.textContent = 'Pregunta ' + (actual + 1) + ' / ' + preguntas.length + ' — Aciertos: ' + puntos;
    barra.hidden = false;
    barra.value = actual;
    introduccion.hidden = true;
    pregunta.textContent = datos.pista;
    imagenPregunta.src = datos.imagen;
    imagenPregunta.alt = datos.alt;
    obraPregunta.textContent = datos.obra;
    opciones.textContent = '';
    respuesta.textContent = '';
    avanzar.hidden = true;
    for (let i = 0; i < datos.opciones.length; i++) {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'opcion';
        boton.textContent = datos.opciones[i];
        boton.addEventListener('click', function () { comprobarRespuesta(i); });
        opciones.appendChild(boton);
    }
    pregunta.focus();
}

function comprobarRespuesta(indice) {
    // Evita sumar puntos dos veces en una misma pregunta.
    if (estado !== 'pregunta') { return; }
    estado = 'respondida';
    const datos = preguntas[actual];
    if (indice === datos.correcta) {
        puntos++;
        respuesta.textContent = '¡Correcto! ' + datos.explicacion;
    } else {
        opciones.children[indice].classList.add('incorrecta');
        respuesta.textContent = 'Respuesta correcta: ' + datos.opciones[datos.correcta] + '. ' + datos.explicacion;
    }
    opciones.children[datos.correcta].classList.add('correcta');
    for (let i = 0; i < opciones.children.length; i++) {
        opciones.children[i].disabled = true;
    }
    barra.value = actual + 1;
    progreso.textContent = 'Pregunta ' + (actual + 1) + ' / ' + preguntas.length + ' — Aciertos: ' + puntos;
    avanzar.hidden = false;
    if (actual === preguntas.length - 1) {
        avanzar.textContent = 'Ver resultado →';
    } else {
        avanzar.textContent = 'Siguiente obra →';
    }
    avanzar.focus();
}

function terminar() {
    estado = 'fin';
    progreso.textContent = 'Desafío finalizado';
    pregunta.textContent = puntos + ' de ' + preguntas.length + ' aciertos';
    opciones.textContent = '';
    if (puntos === preguntas.length) {
        respuesta.textContent = '¡Excelente! Reconociste los seis recursos visuales.';
    } else {
        respuesta.textContent = 'Cada imagen admite nuevas miradas. Podés volver a jugar y explorar sus detalles.';
    }
    avanzar.textContent = 'Volver a jugar →';
    avanzar.focus();
}

avanzar.addEventListener('click', function () {
    if (estado === 'inicio' || estado === 'fin') {
        actual = 0;
        puntos = 0;
        mostrarPregunta();
    } else if (estado === 'respondida') {
        actual++;
        if (actual < preguntas.length) {
            mostrarPregunta();
        } else {
            terminar();
        }
    }
});
