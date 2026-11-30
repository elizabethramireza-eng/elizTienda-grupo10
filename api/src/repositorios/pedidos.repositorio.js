// =============================================================
// CAPA DE REPOSITORIO: consultas SQL de pedidos y sus productos.
// =============================================================

import { bd } from "../bd/instancia.js";

// crearPedido: guarda el pedido y sus productos en UNA transaccion.
// Si algo falla, no queda un pedido a medias.
export function crearPedido({ clienteNombre, fecha, total, items }) {
    bd.exec("BEGIN");
    try {
        const resultado = bd.prepare(
            "INSERT INTO pedidos (cliente_nombre, fecha, total) VALUES (?, ?, ?)"
        ).run(clienteNombre, fecha, total);
        const pedidoId = Number(resultado.lastInsertRowid);

        // for...of: una fila en pedido_items por cada producto del pedido
        const insertarItem = bd.prepare(
            "INSERT INTO pedido_items (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)"
        );
        for (const item of items) {
            insertarItem.run(pedidoId, item.productoId, item.cantidad, item.precioUnitario);
        }

        bd.exec("COMMIT");
        return pedidoId;
    } catch (error) {
        bd.exec("ROLLBACK");
        throw error;
    }
}

// listarPedidos: todos los pedidos, con sus productos dentro de cada uno
export function listarPedidos() {
    const pedidos = bd.prepare(
        "SELECT id, cliente_nombre, fecha, total FROM pedidos ORDER BY id DESC"
    ).all();

    // JOIN: une cada item con el nombre de su producto
    const items = bd.prepare(`
        SELECT pi.pedido_id, pi.producto_id, p.nombre, pi.cantidad, pi.precio_unitario
        FROM pedido_items pi
        JOIN productos p ON p.id = pi.producto_id
        ORDER BY pi.pedido_id
    `).all();

    // map: convierte cada pedido al formato de la API y le agrega sus items
    return pedidos.map((pedido) => ({
        id: pedido.id,
        clienteNombre: pedido.cliente_nombre,
        fecha: pedido.fecha,
        total: pedido.total,
        items: items
            .filter((item) => item.pedido_id === pedido.id)
            .map((item) => ({
                productoId: item.producto_id,
                nombre: item.nombre,
                cantidad: item.cantidad,
                precioUnitario: item.precio_unitario,
            })),
    }));
}