// =============================================================
// Funciones que llaman a la API. Son el UNICO lugar del frontend
// que usa fetch. Las paginas y los componentes las importan.
// =============================================================

// Direccion de la API. NEXT_PUBLIC_ permite leerla en el navegador.
// Si no existe, usa http://localhost:4000 (la API en la computadora).
const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

// peticion: hace la llamada HTTP y devuelve los datos en JSON.
// Si algo falla, lanza un Error con un mensaje claro para el usuario.
async function peticion(ruta, opciones = {}) {
    let respuesta;
    try {
        // await espera la respuesta sin bloquear la pagina
        respuesta = await fetch(`${BASE}${ruta}`, {
            headers: { "Content-Type": "application/json" },
            ...opciones,
        });
    } catch {
        // fetch solo falla de este modo si no hay conexion con el servidor
        throw new Error(`No se pudo conectar con la API. Revise que esté corriendo en ${BASE}.`);
    }

    // Si el cuerpo no es JSON, se usa un objeto vacio
    const datos = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
        // La API envia { error: "mensaje" } cuando algo sale mal
        throw new Error(datos.error ?? `La API respondió con el error ${respuesta.status}.`);
    }
    return datos;
}

// Productos: lista, con filtro de categoria opcional
export function listarProductos(categoria) {
    const filtro = categoria ? `?categoria=${encodeURIComponent(categoria)}` : "";
    return peticion(`/api/productos${filtro}`);
}

export function crearProducto(producto) {
    return peticion("/api/productos", { method: "POST", body: JSON.stringify(producto) });
}

export function actualizarProducto(id, producto) {
    return peticion(`/api/productos/${id}`, { method: "PUT", body: JSON.stringify(producto) });
}

export function borrarProducto(id) {
    return peticion(`/api/productos/${id}`, { method: "DELETE" });
}

// Pedidos
export function crearPedido(pedido) {
    return peticion("/api/pedidos", { method: "POST", body: JSON.stringify(pedido) });
}

export function listarPedidos() {
    return peticion("/api/pedidos");
}
