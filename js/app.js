// Arreglo base del carrito (heredado de Sesión 24)
let carritoCotizacion = [
    { nombre: "Procesador AMD Ryzen 7 5700X", precio: 850.00 }
];

// Botón auxiliar para volver a agregar producto si vacías el carrito al probar
$("#btn-agregar-demo").on("click", function() {
    carritoCotizacion.push({ nombre: "Procesador AMD Ryzen 7 5700X", precio: 850.00 });
    $("#items-cotizacion").html('<li>Procesador AMD Ryzen 7 5700X - <strong>S/ 850.00</strong></li>');
    $("#lbl-subtotal").text("S/ 720.34");
    $("#lbl-igv").text("S/ 129.66");
    $("#lbl-total").text("S/ 850.00");
    $("#btn-carrito-conteo").text("Cotización (1)");
});

// =========================================================
// SESIÓN 25: ABRIR MODAL DESDE EL CARRITO
// =========================================================
$("#btn-procesar-orden").on("click", function() {
    if (carritoCotizacion.length === 0) {
        alert("El carrito está vacío. Agregue componentes antes de procesar su orden.");
        return;
    }
    $("#modal-orden").fadeIn(200);
});

$("#btn-cancelar-modal").on("click", function() {
    $("#modal-orden").fadeOut(200);
});

// =========================================================
// SESIÓN 25: ENVÍO DE FORMULARIO CON LAS 4 FASES DE AJAX
// =========================================================
$("#form-pedido-cliente").on("submit", function(e) {
    e.preventDefault(); // Evitamos que la página se recargue

    // Serializamos todos los campos del formulario en un paquete de texto:
    const datosSerializados = $(this).serialize();
    console.log("[Ajax] Paquete de datos del cliente preparado:", datosSerializados);

    $.ajax({
        type: "POST",
        url: "https://httpbin.org/post", // Servidor público de eco que responde exitosamente
        data: datosSerializados,
        beforeSend: function() {
            // FASE 1: Se ejecuta antes de salir. Mostramos animación y bloqueamos botón
            console.log("[Ajax Fase 1: beforeSend] Iniciando conexión segura...");
            $("#loader-orden").show();
            $("#btn-enviar-orden").prop("disabled", true).text("Transmitiendo...");
        },
        success: function(respuestaServidor) {
            // FASE 2: Se ejecuta al recibir respuesta exitosa (HTTP 200)
            console.log("[Ajax Fase 2: success] El servidor confirmó la recepción:", respuestaServidor);
            alert("¡Orden de compra recibida con éxito en PC COMPANY! Código de orden: PCC-" + Math.floor(Math.random() * 90000 + 10000));

            // Cerramos modal, limpiamos formulario y vaciamos el carrito
            $("#modal-orden").fadeOut(200);
            $("#form-pedido-cliente")[0].reset();
            carritoCotizacion = [];
            $("#items-cotizacion").html('<li class="vacio">No has agregado componentes aún.</li>');
            $("#lbl-subtotal").text("S/ 0.00");
            $("#lbl-igv").text("S/ 0.00");
            $("#lbl-total").text("S/ 0.00");
            $("#btn-carrito-conteo").text("Cotización (0)");
            $("#panel-carrito").removeClass("abierto");
        },
        error: function(xhr, status, error) {
            // FASE 3: Se ejecuta si la conexión falló
            console.error("[Ajax Fase 3: error] Código de fallo HTTP " + xhr.status + ":", error);
            alert("Hubo un problema de conexión al registrar la orden. Por favor intente nuevamente.");
        },
        complete: function() {
            // FASE 4: Se ejecuta SIEMPRE al final de todo
            console.log("[Ajax Fase 4: complete] Ciclo de vida asíncrono finalizado.");
            $("#loader-orden").hide();
            $("#btn-enviar-orden").prop("disabled", false).text("Confirmar y Emitir");
        }
    });
});