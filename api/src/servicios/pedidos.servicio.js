// =============================================================
// CAPA DE SERVICIOS de pedidos.
// Regla importante: el total se calcula con los precios de la base
// de datos, nunca con los precios que manda el navegador.
// =============================================================

import * as pedidosRepositorio from "../repositorios/pedidos.repositorio.js";
import * as productosRepositorio from "../repositorios/productos.repositorio.js";
import { ErrorNoEncontrado, ErrorValidacion } from "./errores.js";
import { validarEntero, validarTexto } from "./validaciones.js";

// Cuantas unidades de un mismo producto se aceptan en un pedido
const MAXIMO_POR_PRODUCTO = 50;

// listarPedidos: todos los pedidos con sus productos
export function listarPedidos() {
    return pedidosRepositorio.listarPedidos();
}

// crearPedido: valida el carrito, calcula el total y guarda el pedido
export function crearPedido(datos) {
    if (typeof datos !== "object" || datos === null) {
        throw new ErrorValidacion("El cuerpo de la petición debe ser un objeto JSON.");
    }

    const clienteNombre = validarTexto(datos.clienteNombre, "clienteNombre", 2, 80);

    if (!Array.isArray(datos.items) || datos.items.length === 0) {
        throw new ErrorValidacion("El pedido necesita al menos un producto en 'items'.");
    }

    // Map: suma las cantidades si el mismo producto aparece dos veces en el carrito
    const cantidades = new Map();
    for (const item of datos.items) {
        const productoId = validarEntero(item?.productoId, "productoId", 1);
        const cantidad = validarEntero(item?.cantidad, "cantidad", 1, MAXIMO_POR_PRODUCTO);
        cantidades.set(productoId, (cantidades.get(productoId) ?? 0) + cantidad);
    }

    // Revisa cada producto en la base de datos y calcula el total con sus precios reales
    let total = 0;
    const items = [];
    for (const [productoId, cantidad] of cantidades) {
        const producto = productosRepositorio.buscarPorId(productoId);
        if (!producto) {
            throw new ErrorNoEncontrado(`No existe un producto con id ${productoId}.`);
        }
        items.push({ productoId, cantidad, precioUnitario: producto.precio });
        total += producto.precio * cantidad;
    }

    const fecha = new Date().toISOString();
    const id = pedidosRepositorio.crearPedido({ clienteNombre, fecha, total, items });

    return { id, clienteNombre, fecha, total, items };
}