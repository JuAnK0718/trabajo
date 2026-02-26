var cola = [];
var enPreparacion = null;
var contador = 1;
window.addEventListener("DOMContentLoaded", function () {
    var btnAgregar = document.getElementById("btnAgregar");
    var btnPreparar = document.getElementById("btnPreparar");
    var btnEntregar = document.getElementById("btnEntregar");
    btnAgregar === null || btnAgregar === void 0 ? void 0 : btnAgregar.addEventListener("click", agregarPedido);
    btnPreparar === null || btnPreparar === void 0 ? void 0 : btnPreparar.addEventListener("click", prepararSiguiente);
    btnEntregar === null || btnEntregar === void 0 ? void 0 : btnEntregar.addEventListener("click", entregarPedido);
});
function agregarPedido() {
    var clienteInput = document.getElementById("cliente");
    var productoSelect = document.getElementById("producto");
    if (!clienteInput || !productoSelect)
        return;
    var cliente = clienteInput.value.trim();
    var producto = productoSelect.value;
    if (!cliente) {
        alert("Ingrese nombre del cliente");
        return;
    }
    var pedido = {
        id: contador++,
        cliente: cliente,
        producto: producto
    };
    cola.push(pedido);
    clienteInput.value = "";
    actualizarVista();
}
function prepararSiguiente() {
    if (enPreparacion !== null) {
        alert("Ya hay un pedido en preparación");
        return;
    }
    if (cola.length === 0) {
        alert("No hay pedidos en cola");
        return;
    }
    enPreparacion = cola.shift() || null;
    actualizarVista();
}
function entregarPedido() {
    if (enPreparacion === null) {
        alert("No hay pedido en preparación");
        return;
    }
    var entregadosDiv = document.getElementById("entregados");
    if (entregadosDiv) {
        var div = document.createElement("div");
        div.className = "pedido";
        div.textContent = "#".concat(enPreparacion.id, " - ").concat(enPreparacion.cliente, " (").concat(enPreparacion.producto, ")");
        entregadosDiv.appendChild(div);
    }
    enPreparacion = null;
    actualizarVista();
}
function actualizarVista() {
    var colaDiv = document.getElementById("cola");
    var prepDiv = document.getElementById("preparacion");
    if (!colaDiv || !prepDiv)
        return;
    colaDiv.innerHTML = "";
    prepDiv.innerHTML = "";
    // Mostrar cola
    cola.forEach(function (p) {
        var div = document.createElement("div");
        div.className = "pedido";
        div.textContent = "#".concat(p.id, " - ").concat(p.cliente, " (").concat(p.producto, ")");
        colaDiv.appendChild(div);
    });
    // Mostrar en preparación
    if (enPreparacion !== null) {
        var div = document.createElement("div");
        div.className = "pedido estado";
        div.textContent = "#".concat(enPreparacion.id, " - ").concat(enPreparacion.cliente, " (").concat(enPreparacion.producto, ")");
        prepDiv.appendChild(div);
    }
}
