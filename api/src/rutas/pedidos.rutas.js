// =============================================================
// CAPA DE RUTAS de pedidos.
// =============================================================

import { Router } from "express";
import * as servicio from "../servicios/pedidos.servicio.js";

export const rutasPedidos = Router();

// GET /api/pedidos: todos los pedidos
rutasPedidos.get("/", (req, res) => {
    res.status(200).json(servicio.listarPedidos());
});

// POST /api/pedidos: guarda el pedido del carrito. 201 = se creó
rutasPedidos.post("/", (req, res) => {
    res.status(201).json(servicio.crearPedido(req.body));
});