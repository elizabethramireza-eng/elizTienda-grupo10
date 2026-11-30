// =============================================================
// Errores propios de la API. Cada uno se traduce a un codigo HTTP
// en servidor.js: 400, 404 o 409.
// =============================================================

// Los datos enviados no cumplen las reglas (400)
export class ErrorValidacion extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = "ErrorValidacion";
    }
}

// El recurso pedido no existe (404)
export class ErrorNoEncontrado extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = "ErrorNoEncontrado";
    }
}

// La operacion choca con datos existentes, por ejemplo borrar un producto que esta en pedidos (409)
export class ErrorConflicto extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = "ErrorConflicto";
    }
}