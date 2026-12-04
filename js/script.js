// =========================================================
// MENÚ HAMBURGUESA
// =========================================================

// Buscamos el botón del menú hamburguesa.
const botonMenu = document.querySelector(".menu-toggle");

// Buscamos el elemento <nav> que contiene los enlaces.
const menu = document.querySelector("nav");

// Detectamos cuando el usuario hace clic en el botón.
botonMenu.addEventListener("click", function () {

    // Agregamos o quitamos la clase "activo" del menú.
    menu.classList.toggle("activo");

    // Comprobamos si el menú quedó abierto.
    const abierto = menu.classList.contains("activo");

    // Actualizamos el atributo de accesibilidad.
    botonMenu.setAttribute("aria-expanded", abierto);
});


// =========================================================
// MODO OSCURO Y LOCALSTORAGE
// =========================================================

// Buscamos el botón que permite cambiar el tema.
const botonTema = document.querySelector(".tema-toggle");

// Buscamos el icono que está dentro del botón.
const iconoTema = botonTema.querySelector("i");

// Esta función aplica el tema recibido y actualiza el botón.
function aplicarTema(modoOscuro) {

    // Activamos o quitamos la clase que cambia los colores del sitio.
    document.body.classList.toggle("modo-oscuro", modoOscuro);

    // Actualizamos el icono según el tema activo.
    if (modoOscuro) {
        iconoTema.classList.remove("fa-moon");
        iconoTema.classList.add("fa-sun");
    } else {
        iconoTema.classList.remove("fa-sun");
        iconoTema.classList.add("fa-moon");
    }

    // Actualizamos los atributos de accesibilidad del botón.
    botonTema.setAttribute(
        "aria-label",
        modoOscuro ? "Activar modo claro" : "Activar modo oscuro"
    );
    botonTema.setAttribute("aria-pressed", modoOscuro);
}

// ---------------------------------------------------------
// Recuperar la preferencia guardada
// ---------------------------------------------------------

// Consultamos en LocalStorage si existe un tema guardado.
const temaGuardado = localStorage.getItem("tema");

// Si el valor guardado es "oscuro", activamos ese tema.
// Si no existe o es otro valor, comenzamos en modo claro.
aplicarTema(temaGuardado === "oscuro");

// ---------------------------------------------------------
// Guardar la preferencia cuando el usuario cambia el tema
// ---------------------------------------------------------

// Detectamos cuando el usuario hace clic en el botón de tema.
botonTema.addEventListener("click", function () {

    // Averiguamos si el modo oscuro está activo actualmente.
    const modoOscuroActivo = document.body.classList.contains("modo-oscuro");

    // Invertimos el estado actual para obtener el nuevo tema.
    const nuevoTema = !modoOscuroActivo;

    // Aplicamos el nuevo tema y actualizamos el botón.
    aplicarTema(nuevoTema);

    // Guardamos la preferencia en LocalStorage.
    // Se almacena texto: "oscuro" o "claro".
    localStorage.setItem("tema", nuevoTema ? "oscuro" : "claro");
});

// Verificamos si el navegador admite Service Workers
if ("serviceWorker" in navigator) {

    // Esperamos a que la página termine de cargar
    window.addEventListener("load", () => {

        // Registramos el Service Worker
        navigator.serviceWorker.register("./sw.js")

            // Si se registra correctamente
            .then((registro) => {
                console.log("Service Worker registrado correctamente");
                console.log(registro);
            })

            // Si ocurre algún error
            .catch((error) => {
                console.error("Error al registrar el Service Worker:", error);
            });
    });
}
