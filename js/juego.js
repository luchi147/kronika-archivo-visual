// Cada pregunta relaciona una imagen de la colección con su título.
const preguntas = [
    {"pista": "¿A qué registro corresponde esta imagen?", "imagen": "img/elefante-blanco.webp", "alt": "Edificio en blanco y negro sobre fondo azul con un rectángulo rojo.", "opciones": ["Elefante Blanco", "Partenón de Libros", "Plan B"], "correcta": 0},
    {"pista": "¿A qué registro corresponde esta imagen?", "imagen": "img/partenon-de-libros.webp", "alt": "Estructura cubierta de libros y transeúntes en blanco y negro sobre fondo naranja.", "opciones": ["Funny Games", "Partenón de Libros", "Elefante Blanco"], "correcta": 1},
    {"pista": "¿A qué registro corresponde esta imagen?", "imagen": "img/plan-b.webp", "alt": "Dos hombres recostados en la parte inferior de una composición oscura.", "opciones": ["Plan B", "Vidas detrás del vidrio", "Funny Games"], "correcta": 0},
    {"pista": "¿A qué registro corresponde esta imagen?", "imagen": "img/funny-games.webp", "alt": "Composición oscura de mesa y sillas con el título Funny Games.", "opciones": ["La ciudad despierta", "Plan B", "Funny Games"], "correcta": 2},
    {"pista": "¿A qué registro corresponde esta imagen?", "imagen": "img/ciudad-despierta.webp", "alt": "Edificios de oficinas de noche con ventanas encendidas y luces azules.", "opciones": ["Vidas detrás del vidrio", "La ciudad despierta", "Elefante Blanco"], "correcta": 1},
    {"pista": "¿A qué registro corresponde esta imagen?", "imagen": "img/vida-detras-del-vidrio.webp", "alt": "Fachada oscura con filas de ventanas, algunas iluminadas en amarillo.", "opciones": ["Partenón de Libros", "Funny Games", "Vidas detrás del vidrio"], "correcta": 2}
];
let actual = 0;
let puntos = 0;
let estado = 'inicio';
const pregunta = document.getElementById('pregunta');
const imagenPregunta = document.getElementById('imagen-pregunta');
const progreso = document.getElementById('progreso');
const opciones = document.getElementById('opciones');
const respuesta = document.getElementById('respuesta');
const avanzar = document.getElementById('avanzar');

function mostrarPregunta() {
    estado = 'pregunta';
    const datos = preguntas[actual];
    progreso.textContent = 'Pregunta ' + (actual + 1) + ' / ' + preguntas.length + ' — Aciertos: ' + puntos;
    pregunta.textContent = datos.pista;
    imagenPregunta.src = datos.imagen;
    imagenPregunta.alt = datos.alt;
    imagenPregunta.hidden = false;
    opciones.replaceChildren();
    respuesta.textContent = '';
    avanzar.hidden = true;
    for (let i = 0; i < datos.opciones.length; i++) {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'opcion';
        boton.textContent = datos.opciones[i];
        boton.addEventListener('click', function () { comprobarRespuesta(i); });
        opciones.append(boton);
    }
    opciones.firstElementChild.focus();
}
function comprobarRespuesta(indice) {
    if (estado !== 'pregunta') { return; }
    estado = 'respondida';
    const correcta = preguntas[actual].correcta;
    if (indice === correcta) {
        puntos++;
        respuesta.textContent = '¡Correcto! Sumaste un punto.';
    } else {
        respuesta.textContent = 'La respuesta correcta es: ' + preguntas[actual].opciones[correcta] + '.';
        opciones.children[indice].classList.add('incorrecta');
    }
    opciones.children[correcta].classList.add('correcta');
    for (let i = 0; i < opciones.children.length; i++) { opciones.children[i].disabled = true; }
    avanzar.hidden = false;
    avanzar.textContent = actual === preguntas.length - 1 ? 'Ver resultado' : 'Siguiente pregunta';
    avanzar.focus();
}
function terminar() {
    estado = 'fin';
    imagenPregunta.hidden = true;
    progreso.textContent = 'Desafío finalizado';
    pregunta.textContent = puntos + ' de ' + preguntas.length + ' aciertos';
    opciones.replaceChildren();
    respuesta.textContent = puntos === preguntas.length ? '¡Reconociste todos los registros!' : 'Podés volver al archivo y jugar otra vez.';
    avanzar.textContent = 'Volver a jugar';
    avanzar.focus();
}
avanzar.addEventListener('click', function () {
    if (estado === 'inicio' || estado === 'fin') {
        actual = 0;
        puntos = 0;
        mostrarPregunta();
    } else if (estado === 'respondida') {
        actual++;
        if (actual < preguntas.length) { mostrarPregunta(); } else { terminar(); }
    }
});
