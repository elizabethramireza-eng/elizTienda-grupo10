// =============================================================
// CAPA DE REPOSITORIO: aqui estan las consultas SQL de productos.
// Ninguna otra capa escribe SQL. Las funciones devuelven objetos
// con nombres en camelCase, no las filas tal como vienen de la base.
// =============================================================

import { bd } from "../bd/instancia.js";

// SQL que se repite: las columnas de productos
const SELECCION = "SELECT id, nombre, categoria, precio, watts_antes, watts_despues, horas_dia FROM productos";

// aFormatoApi: convierte una fila de la base (snake_case) en un objeto de la API (camelCase)
function aProducto(fila) {
    return {
        id: fila.id,
        nombre: fila.nombre,
        categoria: fila.categoria,
        precio: fila.precio,
        wattsAntes: fila.watts_antes,
        wattsDespues: fila.watts_despues,
        horasDia: fila.horas_dia,
    };
}

// listar: todos los productos, o solo los de una categoria si se pasa una
export function listar(categoria) {
    if (categoria !== undefined) {
        // ? se llena con el valor de categoria: nunca se concatena texto en el SQL
        return bd.prepare(`${SELECCION} WHERE categoria = ? ORDER BY id`).all(categoria).map(aProducto);
    }
    return bd.prepare(`${SELECCION} ORDER BY id`).all().map(aProducto);
}

// buscarPorId: el producto, o null si no existe
export function buscarPorId(id) {
    const fila = bd.prepare(`${SELECCION} WHERE id = ?`).get(id);
    return fila ? aProducto(fila) : null;
}

// crear: inserta un producto y devuelve el que quedo guardado (con su id)
export function crear(producto) {
    const resultado = bd.prepare(`
        INSERT INTO productos (nombre, categoria, precio, watts_antes, watts_despues, horas_dia)
        VALUES (?, ?, ?, ?, ?, ?)
    `).run(
        producto.nombre,
        producto.categoria,
        producto.precio,
        producto.wattsAntes,
        producto.wattsDespues,
        producto.horasDia
    );
    // lastInsertRowid: el id que SQLite le asigno a la fila nueva
    return buscarPorId(Number(resultado.lastInsertRowid));
}

// actualizar: cambia los datos de un producto y devuelve el resultado
export function actualizar(id, producto) {
    bd.prepare(`
        UPDATE productos
        SET nombre = ?, categoria = ?, precio = ?, watts_antes = ?, watts_despues = ?, horas_dia = ?
        WHERE id = ?
    `).run(
        producto.nombre,
        producto.categoria,
        producto.precio,
        producto.wattsAntes,
        producto.wattsDespues,
        producto.horasDia,
        id
    );
    return buscarPorId(id);
}

// borrar: elimina el producto. Devuelve true si se borro alguna fila
export function borrar(id) {
    const resultado = bd.prepare("DELETE FROM productos WHERE id = ?").run(id);
    return resultado.changes > 0;
}

// contarPedidos: en cuantos pedidos aparece el producto (para no borrar productos vendidos)
export function contarPedidos(id) {
    const { total } = bd.prepare("SELECT COUNT(*) AS total FROM pedido_items WHERE producto_id = ?").get(id);
    return total;
}