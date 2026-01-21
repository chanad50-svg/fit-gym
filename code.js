// ===============================
// ELEMENTOS DEL DOM
// ===============================

// Enlaces de clases
const enlaces = document.querySelectorAll(".btn--enlaces");
const selectServicio = document.querySelector("#rutina_gym");

// Formulario
const form = document.querySelector(".form");

// Contenedores de precio
const totalContainer = document.querySelector(".cuenta_a_pagar");

// Inputs
const inputFecha = document.querySelector('input[name="fecha"]');
const inputHora = document.querySelector('input[name="hora"]');
const inputNombre = document.querySelector('input[name="nombre"]');
const inputEmail = document.querySelector('input[name="email"]');
const inputNumero = document.querySelector('input[name="numero"]');

// Ventana
const ventana = document.querySelector(".ventana_container");
const cerrarVentana = document.querySelectorAll(".cerrar--ventana");
const datosVentana = document.querySelector(".ventana_datos");
const confirmacionVentana = document.querySelector(".confirmacion_datos");
const cuentaPagada = document.querySelector(".cuenta_pagada");

// ===============================
// DATOS
// ===============================

const clases = {
    yoga: 18,
    cardio: 40,
    crossfit: 30,
    spinning: 20
};

const descuentos = [
    { min: 2, max: 3, porcentaje: 0.05 },
    { min: 4, max: 5, porcentaje: 0.10 }
];

// ===============================
// ENLAZAR CLASES CON SELECT
// ===============================

enlaces.forEach(enlace => {
    enlace.addEventListener("click", () => {
        selectServicio.value = enlace.dataset.servicio;
        calcularTotal();
    });
});

// ===============================
// CALCULAR TOTAL
// ===============================

function calcularTotal() {
    const clase = selectServicio.value;
    const cantidad = parseInt(inputNumero.value);

    if (!clase || isNaN(cantidad) || cantidad < 1) {
        totalContainer.textContent = "Precio total: $0";
        return 0;
    }

    let total = clases[clase] * cantidad;

    descuentos.forEach(desc => {
        if (cantidad >= desc.min && cantidad <= desc.max) {
            total *= (1 - desc.porcentaje);
        }
    });

    totalContainer.textContent = `Precio total: $${total.toFixed(2)}`;
    return total;
}

selectServicio.addEventListener("change", calcularTotal);
inputNumero.addEventListener("input", calcularTotal);

// ===============================
// MOSTRAR VENTANA DE CONFIRMACIÓN
// ===============================

form.addEventListener("submit", (event) => {
    // No preventDefault(), Formspree enviará el formulario

    const total = calcularTotal();
    const servicioTexto = selectServicio.options[selectServicio.selectedIndex].text;

    cuentaPagada.textContent = `Total a pagar: $${total.toFixed(2)}`;

    datosVentana.innerHTML = `
        <h5 class="titulo-especial">Detalles de tu reserva:</h5>

        <div class="div_js">
            <span class="material-symbols-outlined">note_alt</span>
            <span>Clase: <strong>${servicioTexto}</strong></span>
        </div>

        <div class="div_js">
            <span class="material-symbols-outlined">calendar_month</span>
            <span>Fecha: <strong>${inputFecha.value}</strong></span>
        </div>

        <div class="div_js">
            <span class="material-symbols-outlined">schedule</span>
            <span>Hora: <strong>${inputHora.value}</strong></span>
        </div>

        <div class="div_js">
            <span class="material-symbols-outlined">person</span>
            <span>Nombre: <strong>${inputNombre.value}</strong></span>
        </div>

        <div class="div_js">
            <span class="material-symbols-outlined">mail</span>
            <span>Email: <strong>${inputEmail.value}</strong></span>
        </div>

        <div class="div_js">
            <span class="material-symbols-outlined">group</span>
            <span>Participantes: <strong>${inputNumero.value}</strong></span>
        </div>
    `;

    confirmacionVentana.innerHTML = `
        <p>
            Hemos enviado un correo de confirmación a
            <strong>${inputEmail.value}</strong>.
            Por favor llegue 10 minutos antes de su clase.
        </p>
    `;

    // Guardar reserva en localStorage
    const reserva = {
        servicio: selectServicio.value,
        fecha: inputFecha.value,
        hora: inputHora.value,
        nombre: inputNombre.value,
        email: inputEmail.value,
        cantidad: inputNumero.value,
        total: total.toFixed(2)
    };

    localStorage.setItem("reserva", JSON.stringify(reserva));

    // Mostrar ventana (no bloquea el envío)
    ventana.classList.add("activa");
});

// ===============================
// CERRAR VENTANA
// ===============================

cerrarVentana.forEach(btn => {
    btn.addEventListener("click", () => {
        ventana.classList.remove("activa");
    });
});