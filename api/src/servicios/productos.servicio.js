// =============================================================
// CAPA DE SERVICIOS de productos: las reglas del negocio.
// Valida los datos, decide si algo se puede hacer y calcula el ahorro.
// No sabe nada de HTTP ni escribe SQL: eso es de las otras capas.
// =============================================================

import * as repositorio from "../repositorios/productos.repositorio.js";
import { conAhorro } from "./ahorro.js";
import { ErrorConflicto, ErrorNoEncontrado, ErrorValidacion } from "./errores.js";
import { validarEntero, validarNumero, validarTexto } from "./validaciones.js";

// Las unicas categorias que acepta la tienda
const CATEGORIAS = ["iluminacion", "electrodomesticos", "solar"];

// validarId: el id de la URL debe ser un entero positivo
function validarId(id) {
    return validarEntero(Number(id), "id", 1);
}

// validarProducto: revisa todos los campos de un producto y devuelve los datos limpios
function validarProducto(datos) {
    if (typeof datos !== "object" || datos === null) {
        throw new ErrorValidacion("El cuerpo de la petición debe ser un objeto JSON.");
    }

    const nombre = validarTexto(datos.nombre, "nombre", 2, 80);

    if (!CATEGORIAS.includes(datos.categoria)) {
        throw new ErrorValidacion(`La categoría debe ser una de: ${CATEGORIAS.join(", ")}.`);
    }

    const precio = validarEntero(datos.precio, "precio", 1);
    const wattsAntes = validarNumero(datos.wattsAntes, "wattsAntes", 0);
    const wattsDespues = validarNumero(datos.wattsDespues, "wattsDespues", 0);
    const horasDia = validarNumero(datos.horasDia, "horasDia", 0.1, 24);

    // Regla de negocio: el equipo nuevo no puede gastar mas que el viejo
    if (wattsDespues > wattsAntes) {
        throw new ErrorValidacion("'wattsDespues' no puede ser mayor que 'wattsAntes'.");
    }

    return { nombre, categoria: datos.categoria, precio, wattsAntes, wattsDespues, horasDia };
}

// listarProductos: todos, o solo los de una categoria si se pide
export function listarProductos(categoria) {
    if (categoria !== undefined && !CATEGORIAS.includes(categoria)) {
        throw new ErrorValidacion(`La categoría debe ser una de: ${CATEGORIAS.join(", ")}.`);
    }
    // map(conAhorro): a cada producto le agrega su ahorro calculado
    return repositorio.listar(categoria).map(conAhorro);
}

// obtenerProducto: uno solo, o error 404 si no existe
export function obtenerProducto(id) {
    const producto = repositorio.buscarPorId(validarId(id));
    if (!producto) {
        throw new ErrorNoEncontrado(`No existe un producto con id ${id}.`);
    }
    return conAhorro(producto);
}

// crearProducto: valida y guarda un producto nuevo
export function crearProducto(datos) {
    const limpio = validarProducto(datos);
    return conAhorro(repositorio.crear(limpio));
}

// actualizarProducto: primero revisa que exista, luego valida y guarda los cambios
export function actualizarProducto(id, datos) {
    const idValido = validarId(id);
    if (!repositorio.buscarPorId(idValido)) {
        throw new ErrorNoEncontrado(`No existe un producto con id ${id}.`);
    }
    const limpio = validarProducto(datos);
    return conAhorro(repositorio.actualizar(idValido, limpio));
}

// borrarProducto: no se borra un producto que ya aparece en algun pedido
export function borrarProducto(id) {
    const idValido = validarId(id);
    if (!repositorio.buscarPorId(idValido)) {
        throw new ErrorNoEncontrado(`No existe un producto con id ${id}.`);
    }
    if (repositorio.contarPedidos(idValido) > 0) {
        throw new ErrorConflicto("No se puede borrar: el producto ya está en un pedido.");
    }
    repositorio.borrar(idValido);
}