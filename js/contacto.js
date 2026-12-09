const formulario = document.getElementById('contacto');
const estadoFormulario = document.getElementById('estado-formulario');
const enviar = document.getElementById('enviar');

function mostrarError(campo, mensaje) {
    document.getElementById('error-' + campo.id).textContent = mensaje;
    campo.setAttribute('aria-invalid', mensaje === '' ? 'false' : 'true');
}
function validarFormulario() {
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const asunto = document.getElementById('asunto');
    const mensaje = document.getElementById('mensaje');
    mostrarError(nombre, nombre.value.trim().length < 2 ? 'Ingresá un nombre de al menos 2 caracteres.' : '');
    mostrarError(email, !email.validity.valid ? 'Ingresá un correo electrónico válido.' : '');
    mostrarError(asunto, asunto.value === '' ? 'Seleccioná un motivo.' : '');
    mostrarError(mensaje, mensaje.value.trim().length < 10 ? 'Escribí al menos 10 caracteres.' : '');
    const invalido = formulario.querySelector('[aria-invalid="true"]');
    if (invalido) { invalido.focus(); return false; }
    return true;
}
formulario.addEventListener('submit', async function (evento) {
    evento.preventDefault();
    estadoFormulario.textContent = '';
    if (!validarFormulario()) {
        estadoFormulario.textContent = 'Revisá los campos indicados.';
        return;
    }
    // Reemplazar el ID de ejemplo en contacto.html por el ID público real de Formspree.
    if (formulario.action.includes('REEMPLAZAR_ID')) {
        estadoFormulario.textContent = 'El formulario todavía no tiene un destino configurado. No se enviaron datos.';
        return;
    }
    enviar.disabled = true;
    estadoFormulario.textContent = 'Enviando mensaje…';
    try {
        const respuesta = await fetch(formulario.action, {
            method: 'POST',
            body: new FormData(formulario),
            headers: { Accept: 'application/json' }
        });
        if (!respuesta.ok) { throw new Error('No se pudo enviar'); }
        estadoFormulario.textContent = 'Mensaje enviado. ¡Gracias por escribirnos!';
        formulario.reset();
    } catch (error) {
        estadoFormulario.textContent = 'No se pudo enviar el mensaje. Tus datos siguen en el formulario para que puedas intentar otra vez.';
    } finally {
        enviar.disabled = false;
    }
});
