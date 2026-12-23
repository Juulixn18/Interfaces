// ===== Menu hamburguesa =====
const botonMenu = document.querySelector('.boton-menu');
const menu = document.querySelector('.menu');

botonMenu.addEventListener('click', function () {
    menu.classList.toggle('abierto');
    const abierto = menu.classList.contains('abierto');
    botonMenu.setAttribute('aria-expanded', abierto);
    botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});


// ===== Ficha del perfume (modal) =====
const ficha = document.querySelector('#ficha');

// solo el inicio y el catalogo tienen la ficha
if (ficha) {
    const botonesFicha = document.querySelectorAll('.boton-ficha');
    const fotoFicha = document.querySelector('#ficha-foto');

    botonesFicha.forEach(function (boton) {
        boton.addEventListener('click', function () {
            // cojo los datos de la tarjeta donde se ha pulsado
            const tarjeta = boton.closest('.tarjeta-perfume');
            const foto = tarjeta.querySelector('.foto-perfume');

            // la foto grande es la del mismo nombre pero sin "-peq"
            fotoFicha.src = foto.getAttribute('src').replace('-peq', '');
            fotoFicha.alt = foto.alt;
            fotoFicha.classList.toggle('fondo-blanco', foto.classList.contains('fondo-blanco'));

            document.querySelector('#ficha-uso').textContent = tarjeta.querySelector('.uso').textContent;
            document.querySelector('#ficha-nombre').textContent = tarjeta.querySelector('.nombre-perfume').textContent;
            document.querySelector('#ficha-notas').innerHTML = tarjeta.querySelector('.notas').innerHTML;
            document.querySelector('#ficha-descripcion').textContent = tarjeta.querySelector('.descripcion').textContent;

            ficha.classList.add('abierto');
            document.body.classList.add('sin-scroll');
            ficha.showModal();
        });
    });

    document.querySelector('.cerrar-ficha').addEventListener('click', function () {
        ficha.close();
    });

    // si se pincha fuera de la ventana tambien se cierra
    ficha.addEventListener('click', function (e) {
        const caja = ficha.getBoundingClientRect();
        const fuera = e.clientX < caja.left || e.clientX > caja.right ||
                      e.clientY < caja.top || e.clientY > caja.bottom;
        // con el teclado las coordenadas son 0, por eso miro el target
        if (e.target === ficha && fuera) {
            ficha.close();
        }
    });

    // el evento close salta tambien al pulsar Escape
    ficha.addEventListener('close', function () {
        ficha.classList.remove('abierto');
        document.body.classList.remove('sin-scroll');
    });
}


// ===== Buscador del catalogo =====
const buscador = document.querySelector('.buscador');

// quita las tildes para que "limon" encuentre "limón"
function limpiar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

if (buscador) {
    const campoBuscar = document.querySelector('#buscar');

    campoBuscar.addEventListener('input', function () {
        const busqueda = limpiar(campoBuscar.value.trim());
        let encontrados = 0;

        document.querySelectorAll('.tarjeta-perfume').forEach(function (tarjeta) {
            const coincide = limpiar(tarjeta.textContent).includes(busqueda);
            tarjeta.classList.toggle('oculto', !coincide);
            if (coincide) {
                encontrados++;
            }
        });

        document.querySelector('#sin-resultados').classList.toggle('oculto', encontrados > 0);
    });

    // para que al pulsar Enter no se recargue la pagina
    buscador.addEventListener('submit', function (e) {
        e.preventDefault();
    });
}


// ===== Validacion de formularios =====

// devuelve el mensaje de error, o "" si el campo esta bien
function comprobarCampo(campo) {
    const valor = campo.value.trim();

    if (campo.type === 'checkbox') {
        return campo.checked ? '' : 'Tienes que marcar esta casilla.';
    }

    if (campo.required && valor === '') {
        return campo.tagName === 'SELECT' ? 'Elige una opción.' : 'Este campo es obligatorio.';
    }

    if (campo.minLength > 0 && valor !== '' && valor.length < campo.minLength) {
        return 'Escribe al menos ' + campo.minLength + ' caracteres.';
    }

    if (campo.validity.typeMismatch) {
        return 'El correo no es válido.';
    }

    if (campo.validity.patternMismatch) {
        if (campo.id === 'telefono') {
            return 'El teléfono son 9 números y empieza por 6, 7, 8 o 9.';
        }
        return 'El código postal son 5 números.';
    }

    // comprobaciones extra que el HTML no hace
    if (campo.id === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(valor)) {
        return 'Al correo le falta el dominio, por ejemplo .com';
    }

    if ((campo.id === 'nombre' || campo.id === 'ciudad') && /[0-9]/.test(valor)) {
        return 'Aquí no puede haber números.';
    }

    return '';
}

function validar(campo) {
    const mensaje = comprobarCampo(campo);
    document.querySelector('#error-' + campo.id).textContent = mensaje;
    campo.classList.toggle('con-error', mensaje !== '');
    campo.setAttribute('aria-invalid', mensaje !== '');
    return mensaje === '';
}

document.querySelectorAll('.formulario').forEach(function (formulario) {
    const campos = formulario.querySelectorAll('input, select, textarea');
    const mensajeOk = formulario.querySelector('.mensaje-ok');

    // quito los globos del navegador para que salgan mis mensajes.
    // Si no carga el JS, sigue funcionando la validacion del HTML
    formulario.noValidate = true;

    campos.forEach(function (campo) {
        // si ya tenia un error, se va revisando mientras se corrige
        campo.addEventListener('input', function () {
            mensajeOk.classList.add('oculto');
            if (campo.classList.contains('con-error')) {
                validar(campo);
            }
        });
    });

    formulario.addEventListener('submit', function (e) {
        e.preventDefault(); // no hay servidor, asi que no se envia nunca
        let primerError = null;

        campos.forEach(function (campo) {
            if (!validar(campo) && primerError === null) {
                primerError = campo;
            }
        });

        if (primerError) {
            mensajeOk.classList.add('oculto');
            primerError.focus();
        } else {
            formulario.reset();
            mensajeOk.classList.remove('oculto');
        }
    });
});


// ===== Creador: si vienes del catalogo te dice en que perfume te inspiras =====
const avisoBase = document.querySelector('#aviso-base');

if (avisoBase) {
    const nombres = {
        naxos: 'Naxos',
        nefs: 'Nefs',
        baccarat: 'Baccarat Rouge 540',
        erba: 'Erba Pura'
    };
    const base = new URLSearchParams(window.location.search).get('base');

    if (nombres[base]) {
        avisoBase.textContent = 'Te estás inspirando en ' + nombres[base] + '.';
        avisoBase.classList.remove('oculto');
    }
}
