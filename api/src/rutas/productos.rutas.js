// =============================================================
// CAPA DE RUTAS de productos.
// Solo recibe la peticion HTTP, llama al servicio y devuelve JSON
// con el codigo de estado correcto. No tiene reglas ni SQL.
// =============================================================

import { Router } from "express";
import * as servicio from "../servicios/productos.servicio.js";

export const rutasProductos = Router();

// GET /api/productos?categoria=solar  (el filtro es opcional)
rutasProductos.get("/", (req, res) => {
    const productos = servicio.listarProductos(req.query.categoria);
    res.status(200).json(productos);
});

// GET /api/productos/:id
rutasProductos.get("/:id", (req, res) => {
    res.status(200).json(servicio.obtenerProducto(req.params.id));
});

// POST /api/productos: 201 = se creó
rutasProductos.post("/", (req, res) => {
    res.status(201).json(servicio.crearProducto(req.body));
});

// PUT /api/productos/:id: se envían todos los campos
rutasProductos.put("/:id", (req, res) => {
    res.status(200).json(servicio.actualizarProducto(req.params.id, req.body));
});

// DELETE /api/productos/:id
rutasProductos.delete("/:id", (req, res) => {
    servicio.borrarProducto(req.params.id);
    res.status(200).json({ mensaje: "Producto borrado." });
});