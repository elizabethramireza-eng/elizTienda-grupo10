"use client";
// =============================================================
// Componente Carrito: la lista de productos, el total, el ahorro,
// el nombre del cliente y los botones de confirmar y vaciar.
// "use client" porque guarda el nombre del cliente con useState.
// =============================================================

import { useState } from "react";
import { pesos } from "../lib/formato";

// Carrito({ items, onVaciar, onConfirmar, enviando })
export default function Carrito({ items, onVaciar, onConfirmar, enviando }) {
    // useState: el nombre que escribe el cliente
    const [clienteNombre, setClienteNombre] = useState("");

    // Acumuladores: suman el precio y el ahorro de todos los productos
    const total = items.reduce((suma, producto) => suma + producto.precio, 0);
    const ahorroMes = items.reduce((suma, producto) => suma + producto.ahorroPesosMes, 0);
    // Math.ceil: redondea hacia arriba los meses para pagar la compra
    const meses = ahorroMes > 0 ? Math.ceil(total / ahorroMes) : 0;

    return (
        <aside className="carrito">
            <h2>Carrito</h2>

            {items.length === 0 ? (
                <p>El carrito está vacío.</p>
            ) : (
                <>
                    <ul>
                        {items.map((producto, indice) => (
                            <li key={`${producto.id}-${indice}`}>
                                {producto.nombre}: {pesos(producto.precio)}
                            </li>
                        ))}
                    </ul>
                    <p>
                        <strong>Total: {pesos(total)}</strong>
                    </p>
                    <p>
                        Ahorra {pesos(ahorroMes)} al mes: la compra se paga sola en {meses} meses.
                    </p>

                    <label htmlFor="cliente" className="campo-etiqueta">
                        Nombre del cliente
                    </label>
                    <input
                        id="cliente"
                        className="campo"
                        type="text"
                        value={clienteNombre}
                        onChange={(evento) => setClienteNombre(evento.target.value)}
                    />

                    <button
                        className="boton"
                        disabled={enviando}
                        onClick={() => onConfirmar(clienteNombre)}
                    >
                        {enviando ? "Enviando..." : "Confirmar pedido"}
                    </button>
                </>
            )}

            <button className="boton secundario" onClick={onVaciar}>
                Vaciar carrito
            </button>
        </aside>
    );
}
