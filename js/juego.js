const preguntas = [
    { pista: '¿Qué registro corresponde al Archivo 001, ubicado en Villa Lugano?', opciones: ['Abasto', 'Elefante Blanco', 'Planetario'], correcta: 1 },
    { pista: '¿Cuál es la película argentina del año 2009 incluida en la colección?', opciones: ['Plan B', 'Cine Gaumont', 'Biblioteca Nacional'], correcta: 0 },
    { pista: '¿Qué ficha propone pensar la conservación y transmisión de la memoria desde la arquitectura?', opciones: ['Planetario', 'Abasto', 'Biblioteca Nacional'], correcta: 2 },
    { pista: '¿Cuál de estos registros invita a pensar el cine como experiencia colectiva?', opciones: ['Elefante Blanco', 'Cine Gaumont', 'Abasto'], correcta: 1 },
    { pista: '¿Qué registro pertenece a la categoría Cultura y está relacionado con la observación del cielo?', opciones: ['Planetario', 'Plan B', 'Biblioteca Nacional'], correcta: 0 }
];
let actual = 0;
let puntos = 0;
let estado = 'inicio';
const pregunta = document.getElementById('pregunta');
const progreso = document.getElementById('progreso');
const opciones = document.getElementById('opciones');
const respuesta = document.getElementById('respuesta');
const avanzar = document.getElementById('avanzar');

function mostrarPregunta() {
    estado = 'pregunta';
    const datos = preguntas[actual];
    progreso.textContent = 'Pregunta ' + (actual + 1) + ' / ' + preguntas.length + ' — Aciertos: ' + puntos;
    pregunta.textContent = datos.pista;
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
