interface Pedido {
    id: number;
    cliente: string;
    producto: string;
}

let cola: Pedido[] = [];
let enPreparacion: Pedido | null = null;
let contador: number = 1;

window.addEventListener("DOMContentLoaded", () => {

    const btnAgregar = document.getElementById("btnAgregar") as HTMLButtonElement | null;
    const btnPreparar = document.getElementById("btnPreparar") as HTMLButtonElement | null;
    const btnEntregar = document.getElementById("btnEntregar") as HTMLButtonElement | null;

    btnAgregar?.addEventListener("click", agregarPedido);
    btnPreparar?.addEventListener("click", prepararSiguiente);
    btnEntregar?.addEventListener("click", entregarPedido);
});

function agregarPedido(): void {

    const clienteInput = document.getElementById("cliente") as HTMLInputElement | null;
    const productoSelect = document.getElementById("producto") as HTMLSelectElement | null;

    if (!clienteInput || !productoSelect) return;

    const cliente = clienteInput.value.trim();
    const producto = productoSelect.value;

    if (!cliente) {
        alert("Ingrese nombre del cliente");
        return;
    }

    const pedido: Pedido = {
        id: contador++,
        cliente: cliente,
        producto: producto
    };

    cola.push(pedido);
    clienteInput.value = "";

    actualizarVista();
}

function prepararSiguiente(): void {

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

function entregarPedido(): void {

    if (enPreparacion === null) {
        alert("No hay pedido en preparación");
        return;
    }

    const entregadosDiv = document.getElementById("entregados");

    if (entregadosDiv) {
        const div = document.createElement("div");
        div.className = "pedido";
        div.textContent = `#${enPreparacion.id} - ${enPreparacion.cliente} (${enPreparacion.producto})`;
        entregadosDiv.appendChild(div);
    }

    enPreparacion = null;

    actualizarVista();
}

function actualizarVista(): void {

    const colaDiv = document.getElementById("cola");
    const prepDiv = document.getElementById("preparacion");

    if (!colaDiv || !prepDiv) return;

    colaDiv.innerHTML = "";
    prepDiv.innerHTML = "";

    // Mostrar cola
    cola.forEach((p: Pedido) => {
        const div = document.createElement("div");
        div.className = "pedido";
        div.textContent = `#${p.id} - ${p.cliente} (${p.producto})`;
        colaDiv.appendChild(div);
    });

    // Mostrar en preparación
    if (enPreparacion !== null) {
        const div = document.createElement("div");
        div.className = "pedido estado";
        div.textContent = `#${enPreparacion.id} - ${enPreparacion.cliente} (${enPreparacion.producto})`;
        prepDiv.appendChild(div);
    }
}