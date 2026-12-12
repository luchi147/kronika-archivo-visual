// Datos de la colección seleccionada. Revisar las fuentes antes de publicar.
const archivos = [
    {"numero": "001", "titulo": "Elefante Blanco", "categoria": "Memoria y territorio", "lugar": "Villa Lugano, CABA", "texto": "La intervención de color pone en tensión la escala del edificio y la memoria de un paisaje urbano en transformación.", "imagen": "img/elefante-blanco.webp", "alt": "Edificio en blanco y negro sobre fondo azul con un rectángulo rojo.", "fuente": "Fuente visual: intervención gráfica aportada por el estudiante; autoría y licencia de la fotografía base por confirmar.", "formato": "vertical"},
    {"numero": "002", "titulo": "Partenón de Libros", "categoria": "Memoria y territorio", "lugar": "Buenos Aires / 1983", "texto": "Una imagen que invita a pensar la relación entre el espacio público, los libros y la memoria colectiva.", "imagen": "img/partenon-de-libros.webp", "alt": "Estructura cubierta de libros y transeúntes en blanco y negro sobre fondo naranja.", "fuente": "Fuente visual: intervención gráfica aportada por el estudiante; autoría y licencia de la fotografía base por confirmar.", "formato": "vertical"},
    {"numero": "003", "titulo": "Plan B", "categoria": "Cine", "lugar": "Argentina / 2009", "texto": "La oscuridad y el espacio vacío concentran la mirada en la cercanía de dos cuerpos y sugieren una lectura de la intimidad.", "imagen": "img/plan-b.webp", "alt": "Dos hombres recostados en la parte inferior de una composición oscura.", "fuente": "Fuente visual: imagen aportada por el estudiante, vinculada a Plan B; origen exacto y permiso por confirmar.", "formato": "vertical"},
    {"numero": "006", "titulo": "Vidas detrás del vidrio", "categoria": "Fotografía urbana", "lugar": "Localización por confirmar", "texto": "La repetición de ventanas y los destellos de luz convierten la fachada en una composición de ritmos y contrastes.", "imagen": "img/vida-detras-del-vidrio.webp", "alt": "Fachada oscura con filas de ventanas, algunas iluminadas en amarillo.", "fuente": "Fuente visual: fotografía aportada por el estudiante; autoría y localización por confirmar.", "formato": "vertical"},
    {"numero": "004", "titulo": "Funny Games", "categoria": "Cine", "lugar": "Austria / 1997", "texto": "La mesa vacía, la espera y la iluminación construyen una lectura visual de la tensión en lo cotidiano.", "imagen": "img/funny-games.webp", "alt": "Composición oscura de mesa y sillas con el título Funny Games.", "fuente": "Fuente visual: pieza gráfica aportada por el estudiante; autoría y derechos de sus recursos por confirmar.", "formato": "horizontal"},
    {"numero": "005", "titulo": "La ciudad despierta", "categoria": "Fotografía urbana", "lugar": "Localización por confirmar", "texto": "Las luces azules y cálidas de los edificios dibujan una ciudad que permanece activa después del anochecer.", "imagen": "img/ciudad-despierta.webp", "alt": "Edificios de oficinas de noche con ventanas encendidas y luces azules.", "fuente": "Fuente visual: fotografía aportada por el estudiante; autoría y localización por confirmar.", "formato": "horizontal"}
];
let visibles = archivos;
let posicion = 0;
const galeria = document.getElementById('galeria');
const ficha = document.getElementById('ficha');

function crearImagen(archivo) {
    if (archivo.imagen !== '') {
        const imagen = document.createElement('img');
        imagen.src = archivo.imagen;
        imagen.alt = archivo.alt;
        imagen.className = 'foto-registro';
        return imagen;
    }
    const reserva = document.createElement('div');
    reserva.className = 'reserva-foto';
    const numero = document.createElement('strong');
    numero.textContent = archivo.numero;
    const aviso = document.createElement('span');
    aviso.className = 'etiqueta';
    aviso.textContent = 'Fotografía pendiente';
    reserva.append(numero, aviso);
    return reserva;
}

function mostrarGaleria() {
    galeria.replaceChildren();
    for (let i = 0; i < visibles.length; i++) {
        const archivo = visibles[i];
        const columna = document.createElement('div');
        // En la vista completa, las piezas verticales ocupan un cuarto de fila
        // y las horizontales, media fila. Al filtrar, se muestran de a dos.
        if (visibles.length === archivos.length && archivo.formato === 'vertical') {
            columna.className = 'col-sm-6 col-lg-3';
        } else {
            columna.className = 'col-md-6';
        }
        const articulo = document.createElement('article');
        articulo.className = 'registro';
        const numero = document.createElement('p');
        numero.className = 'etiqueta';
        numero.textContent = 'Archivo ' + archivo.numero + ' / ' + archivo.categoria;
        const titulo = document.createElement('h3');
        titulo.textContent = archivo.titulo;
        const lugar = document.createElement('p');
        lugar.textContent = archivo.lugar;
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'accion abrir-ficha';
        boton.dataset.posicion = i;
        boton.textContent = 'Abrir ficha';
        boton.setAttribute('aria-label', 'Abrir ficha de ' + archivo.titulo);
        articulo.append(numero, crearImagen(archivo), titulo, lugar, boton);
        columna.append(articulo);
        galeria.append(columna);
    }
    document.getElementById('cantidad').textContent = visibles.length + ' registros';
}

function mostrarFicha() {
    const archivo = visibles[posicion];
    document.getElementById('ficha-numero').textContent = 'Archivo ' + archivo.numero + ' / ' + archivo.categoria;
    document.getElementById('ficha-titulo').textContent = archivo.titulo;
    document.getElementById('ficha-lugar').textContent = archivo.lugar;
    document.getElementById('ficha-texto').textContent = archivo.texto;
    document.getElementById('ficha-imagen').replaceChildren(crearImagen(archivo));
    document.getElementById('ficha-fuente').textContent = archivo.fuente || 'Fuente visual: pendiente de incorporación.';
    document.getElementById('anterior').disabled = visibles.length < 2;
    document.getElementById('siguiente').disabled = visibles.length < 2;
}

// jQuery se utiliza para los filtros y los eventos de los botones generados dinámicamente.
$('.filtro[data-categoria]').on('click', function () {
    const categoria = $(this).attr('data-categoria');
    $('.filtro[data-categoria]').removeClass('activo').attr('aria-pressed', 'false');
    $(this).addClass('activo').attr('aria-pressed', 'true');
    visibles = [];
    for (let i = 0; i < archivos.length; i++) {
        if (categoria === 'todos' || archivos[i].categoria === categoria) {
            visibles.push(archivos[i]);
        }
    }
    mostrarGaleria();
});
$('#galeria').on('click', '.abrir-ficha', function () {
    posicion = Number($(this).attr('data-posicion'));
    mostrarFicha();
    ficha.showModal();
});
document.getElementById('cerrar').addEventListener('click', function () { ficha.close(); });
document.getElementById('anterior').addEventListener('click', function () {
    posicion = (posicion - 1 + visibles.length) % visibles.length;
    mostrarFicha();
});
document.getElementById('siguiente').addEventListener('click', function () {
    posicion = (posicion + 1) % visibles.length;
    mostrarFicha();
});
mostrarGaleria();
