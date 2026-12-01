const CATALOGO = [
    { codigo: "P001", nombre: "Cerveza club colombia", precio: 8000 },
    { codigo: "P002", nombre: "Aguardiente antioqueño", precio: 25000 },
    { codigo: "P003", nombre: "Ron medellín", precio: 55000 },
    { codigo: "P004", nombre: "Papas fritas", precio: 7000 },
    { codigo: "P005", nombre: "Buchanan's", precio: 210000 }
];


let pedido = [];
let indiceAEliminar = null;



const formPedido = document.getElementById("form-pedido");
const selectProducto = document.getElementById("select-producto");
const inputPrecioUnitario = document.getElementById("precio-unitario");
const inputCantidad = document.getElementById("input-cantidad");
const spanSubtotalPrevio = document.getElementById("subtotal-previo");
const mensajeEstado = document.getElementById("mensaje-estado");
const cuerpoTabla = document.getElementById("cuerpo-tabla");

const spanTotalUnidades = document.getElementById("total-unidades");
const spanSubtotalAcumulado = document.getElementById("subtotal-acumulado");
const spanPorcentajeDescuento = document.getElementById("porcentaje-descuento");
const spanValorDescuento = document.getElementById("valor-descuento");
const pTotalPagar = document.getElementById("total-pagar");
const btnNuevoPedido = document.getElementById("btn-nuevo-pedido");

const modalConfirmacion = document.getElementById("modal-confirmacion");
const textoModalConfirmacion = document.getElementById("texto-modal-confirmacion");
const btnCancelarBorrado = document.getElementById("btn-cancelar-borrado");
const btnConfirmarBorrado = document.getElementById("btn-confirmar-borrado");


function formatearMoneda(valor) {
    return "$" + valor.toLocaleString("es-CO");
}


function buscarProductoPorCodigo(codigo) {
    for (let i = 0; i < CATALOGO.length; i++) {
        if (CATALOGO[i].codigo === codigo) {
            return CATALOGO[i];
        }
    }
    return null;
}


function mostrarMensaje(texto, tipo) {
    mensajeEstado.textContent = texto;
    mensajeEstado.className = "mensaje " + tipo;
}

function ocultarMensaje() {
    mensajeEstado.textContent = "";
    mensajeEstado.className = "mensaje oculto";
}


function actualizarVistaPrevia() {
    const codigoSeleccionado = selectProducto.value;
    const producto = buscarProductoPorCodigo(codigoSeleccionado);

    if (producto === null) {
        inputPrecioUnitario.value = "$0";
        spanSubtotalPrevio.textContent = "$0";
        return;
    }

    inputPrecioUnitario.value = formatearMoneda(producto.precio);

    const cantidad = Number(inputCantidad.value);
    if (Number.isInteger(cantidad) && cantidad > 0) {
        const subtotalLinea = producto.precio * cantidad;
        spanSubtotalPrevio.textContent = formatearMoneda(subtotalLinea);
    } else {
        spanSubtotalPrevio.textContent = "$0";
    }
}


function validarEntrada(codigoProducto, cantidadTexto) {
    if (codigoProducto === "") {
        return {
            valido: false,
            mensaje: "Error: Debe seleccionar un producto del catálogo."
        };
    }

    if (cantidadTexto.trim() === "") {
        return {
            valido: false,
            mensaje: "Error: Debe ingresar la cantidad de unidades."
        };
    }

    const cantidadNumero = Number(cantidadTexto);

    if (Number.isNaN(cantidadNumero) || cantidadNumero <= 0) {
        return {
            valido: false,
            mensaje: "Error: La cantidad debe ser un número mayor que cero."
        };
    }

    if (!Number.isInteger(cantidadNumero)) {
        return {
            valido: false,
            mensaje: "Error: La cantidad debe ser un número entero (sin decimales)."
        };
    }

    return {
        valido: true,
        mensaje: "Producto agregado correctamente al pedido."
    };
}


function agregarProductoAlPedido(evento) {
    evento.preventDefault();

    const codigoSeleccionado = selectProducto.value;
    const cantidadTexto = inputCantidad.value;

    
    const resultadoValidacion = validarEntrada(codigoSeleccionado, cantidadTexto);

    if (!resultadoValidacion.valido) {
        mostrarMensaje(resultadoValidacion.mensaje, "error");
        return;
    }

    
    const productoEncontrado = buscarProductoPorCodigo(codigoSeleccionado);
    const cantidad = Number(cantidadTexto);
    const subtotalRegistro = productoEncontrado.precio * cantidad;

    
    const nuevoRegistro = {
        codigo: productoEncontrado.codigo,
        nombre: productoEncontrado.nombre,
        precioUnitario: productoEncontrado.precio,
        cantidad: cantidad,
        subtotal: subtotalRegistro
    };

    pedido.push(nuevoRegistro);

   
    renderizarTablaPedido();
    calcularYMostrarLiquidacion();
    mostrarMensaje(resultadoValidacion.mensaje, "exito");

    selectProducto.value = "";
    inputCantidad.value = "";
    inputPrecioUnitario.value = "$0";
    spanSubtotalPrevio.textContent = "$0";
}

function abrirModalConfirmacion(indice) {
    indiceAEliminar = indice;
    const producto = pedido[indice];

    textoModalConfirmacion.textContent =
        `¿Estás seguro de eliminar "${producto.nombre}" (Cantidad: ${producto.cantidad}) del pedido?`;

    modalConfirmacion.classList.remove("oculto");
}

function cerrarModalConfirmacion() {
    indiceAEliminar = null;
    modalConfirmacion.classList.add("oculto");
}

function confirmarEliminacionProducto() {
    if (indiceAEliminar === null) {
        return;
    }

    pedido.splice(indiceAEliminar, 1);
    cerrarModalConfirmacion();
    renderizarTablaPedido();
    calcularYMostrarLiquidacion();
    mostrarMensaje("Producto eliminado del pedido.", "exito");
}

function renderizarTablaPedido() {
    if (pedido.length === 0) {
        cuerpoTabla.innerHTML = `
            <tr>
                <td colspan="5" class="fila-vacia">Aún no hay productos registrados en el pedido.</td>
            </tr>
        `;
        return;
    }

    let filasHTML = "";

    for (let i = 0; i < pedido.length; i++) {
        const item = pedido[i];
        filasHTML += `
            <tr>
                <td>${item.nombre}</td>
                <td>${formatearMoneda(item.precioUnitario)}</td>
                <td>${item.cantidad}</td>
                <td>${formatearMoneda(item.subtotal)}</td>
                <td><button type="button" class="botonBorrar" data-indice="${i}">🗑️</button></td>
            </tr>
        `;
    }

    cuerpoTabla.innerHTML = filasHTML;
}

function calcularYMostrarLiquidacion() {
    let totalUnidades = 0;
    let subtotalAcumulado = 0;

    
    for (let i = 0; i < pedido.length; i++) {
        totalUnidades += pedido[i].cantidad;
        subtotalAcumulado += pedido[i].subtotal;
    }

    
    let porcentajeDescuento = 0;

    if (subtotalAcumulado >= 100000) {
        porcentajeDescuento = 10;
    } else if (subtotalAcumulado >= 50000) {
        porcentajeDescuento = 5;
    } else {
        porcentajeDescuento = 0;
    }

    
    const valorDescuento = subtotalAcumulado * (porcentajeDescuento / 100);
    const totalPagar = subtotalAcumulado - valorDescuento;

    
    spanTotalUnidades.textContent = totalUnidades;
    spanSubtotalAcumulado.textContent = formatearMoneda(subtotalAcumulado);
    spanPorcentajeDescuento.textContent = porcentajeDescuento + "%";
    spanValorDescuento.textContent = formatearMoneda(valorDescuento);
    pTotalPagar.textContent = formatearMoneda(totalPagar);
}


function reiniciarPedido() {
    pedido = [];
    formPedido.reset();
    inputPrecioUnitario.value = "$0";
    spanSubtotalPrevio.textContent = "$0";
    ocultarMensaje();
    renderizarTablaPedido();
    calcularYMostrarLiquidacion();
}

selectProducto.addEventListener("change", actualizarVistaPrevia);
inputCantidad.addEventListener("input", actualizarVistaPrevia);
formPedido.addEventListener("submit", agregarProductoAlPedido);
btnNuevoPedido.addEventListener("click", reiniciarPedido);

cuerpoTabla.addEventListener("click", function (evento) {
    if (evento.target.classList.contains("botonBorrar")) {
        const indice = Number(evento.target.dataset.indice);
        abrirModalConfirmacion(indice);
    }
});

btnConfirmarBorrado.addEventListener("click", confirmarEliminacionProducto);
btnCancelarBorrado.addEventListener("click", cerrarModalConfirmacion);

modalConfirmacion.addEventListener("click", function (evento) {
    if (evento.target === modalConfirmacion) {
        cerrarModalConfirmacion();
    }
});