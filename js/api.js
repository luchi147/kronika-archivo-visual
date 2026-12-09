const buscar = document.getElementById('buscar');
const resultados = document.getElementById('resultados');
const estadoApi = document.getElementById('estado-api');
const botonBuscar = buscar.querySelector('button');

async function consultarApi(tema) {
    resultados.replaceChildren();
    estadoApi.textContent = 'Consultando Wikipedia…';
    botonBuscar.disabled = true;
    // Consulta pública de solo lectura. origin=* permite la petición desde otro dominio.
    const url = 'https://es.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=6&srsearch=' + encodeURIComponent(tema);
    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) { throw new Error('Error HTTP'); }
        const datos = await respuesta.json();
        if (!datos.query || !Array.isArray(datos.query.search)) { throw new Error('Respuesta inesperada'); }
        const articulos = datos.query.search;
        if (articulos.length === 0) {
            estadoApi.textContent = 'No encontramos artículos. Elegí otro tema.';
            return;
        }
        // Transformamos los resultados JSON en elementos del DOM, sin insertar HTML externo.
        for (let i = 0; i < articulos.length; i++) {
            const articulo = articulos[i];
            const columna = document.createElement('div');
            columna.className = 'col-md-6 col-lg-4';
            const ficha = document.createElement('article');
            ficha.className = 'resultado-api';
            const titulo = document.createElement('h3');
            titulo.textContent = articulo.title;
            const descripcion = document.createElement('p');
            const fragmento = new DOMParser().parseFromString(articulo.snippet || '', 'text/html');
            descripcion.textContent = fragmento.body.textContent + '…';
            const enlace = document.createElement('a');
            enlace.href = 'https://es.wikipedia.org/?curid=' + encodeURIComponent(articulo.pageid);
            enlace.textContent = 'Leer artículo: ' + articulo.title;
            ficha.append(titulo, descripcion, enlace);
            columna.append(ficha);
            resultados.append(columna);
        }
        estadoApi.textContent = articulos.length + ' artículos encontrados.';
    } catch (error) {
        estadoApi.textContent = 'No pudimos consultar la API. Revisá tu conexión y volvé a intentar. El archivo local sigue disponible.';
    } finally {
        botonBuscar.disabled = false;
    }
}
buscar.addEventListener('submit', function (evento) {
    evento.preventDefault();
    consultarApi(document.getElementById('tema').value);
});
