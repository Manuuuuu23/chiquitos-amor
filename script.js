document.addEventListener('DOMContentLoaded', () => {
    const detalles = document.querySelectorAll('.detalle');
    let indiceActual = 0;

    // Función para mostrar solo el detalle actual
    function mostrarDetalle(indice) {
        // Oculta todas las secciones
        detalles.forEach(detalle => {
            detalle.classList.remove('activo');
        });

        // Muestra la sección deseada
        if (detalles[indice]) {
            detalles[indice].classList.add('activo');
            indiceActual = indice;
        }
    }

    // Navegar al siguiente detalle
    window.nextDetalle = function() {
        // Calcula el índice del siguiente detalle (vuelve al inicio si llega al final)
        const siguienteIndice = (indiceActual + 1) % detalles.length;
        mostrarDetalle(siguienteIndice);
    };

    // Navegar al detalle anterior
    window.previousDetalle = function() {
        // Calcula el índice del detalle anterior (va al final si llega al inicio)
        const anteriorIndice = (indiceActual - 1 + detalles.length) % detalles.length;
        mostrarDetalle(anteriorIndice);
    };

    // Inicializa la primera sección
    mostrarDetalle(indiceActual);

    // Asigna el evento al botón de la primera sección (el corazón)
    const nextButton = document.getElementById('next-button');
    if(nextButton) {
        nextButton.addEventListener('click', window.nextDetalle);
    }
});