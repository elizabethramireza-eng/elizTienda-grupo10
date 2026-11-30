// =============================================================
// Arranque de la API: configura Express, las rutas y los errores.
// Comando: npm run iniciar   (o npm run dev para recargar al guardar)
// =============================================================

import express from "express";
import { rutasPedidos } from "./rutas/pedidos.rutas.js";
import { rutasProductos } from "./rutas/productos.rutas.js";
import { ErrorConflicto, ErrorNoEncontrado, ErrorValidacion } from "./servicios/errores.js";

const app = express();

// Puerto de la API. Si la variable PORT no existe, usa 4000
const PUERTO = process.env.PORT ?? 4000;

// CORS: el frontend corre en otro puerto (3000); el navegador necesita este permiso
app.use((req, res, next) => {
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type");
    // OPTIONS: el navegador pregunta antes de enviar, y basta con responder 204
    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }
    next();
});

// Convierte el cuerpo de la peticion (JSON) en req.body
app.use(express.json());

// Las rutas de cada recurso
app.use("/api/productos", rutasProductos);
app.use("/api/pedidos", rutasPedidos);

// Si ninguna ruta coincide, 404 en JSON
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada." });
});

// MANEJO DE ERRORES: Express llama esta funcion cuando algo lanza un error.
// Cada tipo de error se traduce a su codigo HTTP.
app.use((error, req, res, next) => {
    if (error instanceof ErrorValidacion) {
        return res.status(400).json({ error: error.message });
    }
    if (error instanceof ErrorNoEncontrado) {
        return res.status(404).json({ error: error.message });
    }
    if (error instanceof ErrorConflicto) {
        return res.status(409).json({ error: error.message });
    }
    // JSON mal escrito en el cuerpo de la peticion
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({ error: "El JSON enviado no es válido." });
    }
    // Cualquier otro error: se registra en la consola y el cliente recibe 500 sin detalles
    console.error(error);
    res.status(500).json({ error: "Error interno del servidor." });
});

app.listen(PUERTO, () => {
    console.log(`API lista en http://localhost:${PUERTO}`);
});