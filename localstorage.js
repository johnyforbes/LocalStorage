let editIndex = null;

function obtenerPedidos() {
    return JSON.parse(localStorage.getItem('pedidos')) || [];
}

function guardarPedidos(pedidos) {
    localStorage.setItem('pedidos', JSON.stringify(pedidos));
}

function agregarPedido(pedido) {
    const pedidos = obtenerPedidos();
    pedidos.push(pedido);
    guardarPedidos(pedidos);
}

function eliminarPedido(indice) {
    const pedidos = obtenerPedidos();
    pedidos.splice(indice, 1);
    guardarPedidos(pedidos);
    mostrarPedidos();
}

function editarPedido(indice) {
    const pedidos = obtenerPedidos();
    const pedido = pedidos[indice];
    document.getElementById('cliente').value = pedido.cliente;
    document.getElementById('producto').value = pedido.producto;
    document.getElementById('precio').value = pedido.precio;
    document.getElementById('imagen').value = pedido.imagen;
    document.getElementById('descripcion').value = pedido.descripcion;
    document.getElementById('guardar-btn').textContent = 'Actualizar Pedido';
    editIndex = indice;
}

function mostrarPedidos() {
    const tbody = document.getElementById('tabla-pedidos');
    tbody.innerHTML = '';
    const pedidos = obtenerPedidos();
    const textoBusqueda = document.getElementById('buscador').value.toLowerCase();

    pedidos.forEach(function(pedido, indice) {
        if (pedido.producto.toLowerCase().includes(textoBusqueda)) {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${indice + 1}</td>
                <td>${pedido.cliente}</td>
                <td>${pedido.producto}</td>
                <td>$${pedido.precio}</td>
                <td><img src="${pedido.imagen}" alt="" style="width:40px;height:40px;"></td>
                <td>${pedido.descripcion}</td>
                <td>
                    <button onclick="editarPedido(${indice})">Editar</button>
                    <button onclick="eliminarPedido(${indice})">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        }
    });
}

// Escucha el evento de búsqueda
document.getElementById('buscador').addEventListener('input', mostrarPedidos);

document.getElementById('pedido-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const cliente = document.getElementById('cliente').value;
    const producto = document.getElementById('producto').value;
    const precio = document.getElementById('precio').value;
    const imagen = document.getElementById('imagen').value;
    const descripcion = document.getElementById('descripcion').value;
    const pedido = { cliente, producto, precio, imagen, descripcion };

    if (editIndex !== null) {
        // Actualizar pedido existente
        const pedidos = obtenerPedidos();
        pedidos[editIndex] = pedido;
        guardarPedidos(pedidos);
        editIndex = null;
        document.getElementById('guardar-btn').textContent = 'Guardar Pedido';
    } else {
        // Agregar nuevo pedido
        agregarPedido(pedido);
    }
    mostrarPedidos();
    e.target.reset();
});

mostrarPedidos();