// =============================================================
// Componente TarjetaProducto: muestra UN producto.
// Props: el producto y la funcion que se llama al agregarlo al carrito.
// =============================================================

import { nombreCategoria, pesos } from "../lib/formato";

// TarjetaProducto({ producto, onAgregar }): desestructuracion de las props
export default function TarjetaProducto({ producto, onAgregar }) {
    const {
        nombre,
        categoria,
        precio,
        wattsAntes,
        wattsDespues,
        horasDia,
        ahorroKwhMes,
        ahorroPesosMes,
    } = producto;

    return (
        <article className="tarjeta">
            <h3>{nombre}</h3>
            {/* El primer p va con la categoria: asi el segundo p es el de la descripcion */}
            <p>
                <span className="categoria">{nombreCategoria(categoria)}</span> Reemplaza un equipo de{" "}
                {wattsAntes} W por uno de {wattsDespues} W, encendido {horasDia} horas al día.
            </p>
            <p className="precio">{pesos(precio)}</p>
            <p>
                Ahorra{" "}
                <span className="ahorro">
                    {ahorroKwhMes.toLocaleString("es-CO", { maximumFractionDigits: 1 })} kWh
                </span>{" "}
                al mes: <span className="ahorro">{pesos(ahorroPesosMes)}</span>
            </p>
            {/* onClick: al hacer clic, se llama la funcion que el padre paso por props */}
            <button className="boton" onClick={() => onAgregar(producto)}>
                Agregar al carrito
            </button>
        </article>
    );
}
