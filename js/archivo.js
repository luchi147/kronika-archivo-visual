// Cada objeto es un registro. Completar imagen, alt y fuente con material autorizado.
const archivos = [
    { numero: '001', titulo: 'Elefante Blanco', categoria: 'Arquitectura', lugar: 'Villa Lugano, CABA', texto: 'Una propuesta para pensar la memoria urbana a través de un edificio que formó parte del paisaje de Villa Lugano.', imagen: '', alt: '', fuente: '' },
    { numero: '002', titulo: 'Plan B', categoria: 'Cine', lugar: 'Argentina / 2009', texto: 'Una propuesta de lectura visual del cine argentino a partir de la película Plan B. El registro invita a pensar los vínculos y la intimidad.', imagen: '', alt: '', fuente: '' },
    { numero: '003', titulo: 'Abasto', categoria: 'Arquitectura', lugar: 'Buenos Aires, CABA', texto: 'Una mirada sobre la transformación de los espacios de la ciudad y las huellas de sus usos anteriores.', imagen: '', alt: '', fuente: '' },
    { numero: '004', titulo: 'Biblioteca Nacional', categoria: 'Arquitectura', lugar: 'Buenos Aires, CABA', texto: 'Un registro que relaciona la arquitectura con las prácticas de conservación y transmisión de la memoria.', imagen: '', alt: '', fuente: '' },
    { numero: '005', titulo: 'Cine Gaumont', categoria: 'Cine', lugar: 'Buenos Aires, CABA', texto: 'Una ficha dedicada al cine como lugar de encuentro y experiencia colectiva.', imagen: '', alt: '', fuente: '' },
    { numero: '006', titulo: 'Planetario', categoria: 'Cultura', lugar: 'Buenos Aires, CABA', texto: 'Una propuesta para observar cómo un espacio cultural puede transformar nuestra manera de mirar el cielo.', imagen: '', alt: '', fuente: '' }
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
        columna.className = 'col-md-6 col-lg-4';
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
