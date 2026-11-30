"use client";
// =============================================================
// Pagina /catalogo: filtros, tarjetas de productos y carrito.
// "use client" porque usa useState y useEffect (se ejecutan en el navegador).
// =============================================================

import { useEffect, useState } from "react";
import Carrito from "../../components/Carrito";
import Filtros from "../../components/Filtros";
import TarjetaProducto from "../../components/TarjetaProducto";
import { crearPedido, listarProductos } from "../../lib/api";
import { pesos } from "../../lib/formato";

// Las opciones del filtro: un arreglo de objetos
const FILTROS = [
    { valor: "todas", texto: "Todas" },
    { valor: "iluminacion", texto: "Iluminación" },
    { valor: "electrodomesticos", texto: "Electrodomésticos" },
    { valor: "solar", texto: "Energía solar" },
];

export default function Catalogo() {
    // useState: cada dato que cambia y que debe redibujar la pantalla
    const [productos, setProductos] = useState([]);
    const [filtro, setFiltro] = useState("todas");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [carrito, setCarrito] = useState([]);
    const [enviando, setEnviando] = useState(false);
    const [mensaje, setMensaje] = useState("");

    // useEffect: carga los productos desde la API cada vez que cambia el filtro.
    // El dependencia [filtro] le dice cuando volver a ejecutarse.
    useEffect(() => {
        // cancelado evita actualizar la pantalla si el filtro cambio antes de que llegara la respuesta
        let cancelado = false;

        // async/await: espera la respuesta de la API sin congelar la pagina
        async function cargar() {
            setCargando(true);
            setError("");
            try {
                const datos = await listarProductos(filtro === "todas" ? undefined : filtro);
                if (!cancelado) setProductos(datos);
            } catch (err) {
                // Si la API no responde, se muestra el mensaje claro que lanzo lib/api.js
                if (!cancelado) setError(err.message);
            } finally {
                if (!cancelado) setCargando(false);
            }
        }

        cargar();
        // La funcion que devuelve useEffect se ejecuta al salir o antes de la siguiente carga
        return () => {
            cancelado = true;
        };
    }, [filtro]);

    // Agrega un producto al carrito. Se usa la forma funcional (actual => ...)
    // para tomar siempre la lista mas reciente
    function agregar(producto) {
        setCarrito((actual) => [...actual, producto]);
        setMensaje("");
    }

    // Envia el pedido con POST. La API calcula el total con sus propios precios.
    async function confirmar(clienteNombre) {
        setEnviando(true);
        setMensaje("");
        setError("");
        try {
            // Cuenta cuantas unidades hay de cada producto
            const conteo = {};
            for (const producto of carrito) {
                conteo[producto.id] = (conteo[producto.id] ?? 0) + 1;
            }
            const items = Object.entries(conteo).map(([id, cantidad]) => ({
                productoId: Number(id),
                cantidad,
            }));

            const pedido = await crearPedido({ clienteNombre, items });
            setCarrito([]);
            setMensaje(`Pedido #${pedido.id} guardado. Total: ${pesos(pedido.total)}.`);
        } catch (err) {
            setError(err.message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <>
            <section className="seccion">
                <h2>Catálogo</h2>
                <p>Cada producto dice cuánto le ahorra al mes, con una tarifa de 960,34 COP/kWh.</p>
            </section>

            <Filtros opciones={FILTROS} activa={filtro} onElegir={setFiltro} />

            {error && (
                <p className="mensaje error" role="alert">
                    {error}
                </p>
            )}
            {mensaje && <p className="mensaje ok">{mensaje}</p>}

            <div className="catalogo">
                <section>
                    {cargando ? (
                        <p>Cargando productos...</p>
                    ) : (
                        <div className="tarjetas">
                            {productos.map((producto) => (
                                <TarjetaProducto key={producto.id} producto={producto} onAgregar={agregar} />
                            ))}
                        </div>
                    )}
                </section>

                <Carrito
                    items={carrito}
                    onVaciar={() => setCarrito([])}
                    onConfirmar={confirmar}
                    enviando={enviando}
                />
            </div>
        </>
    );
}
