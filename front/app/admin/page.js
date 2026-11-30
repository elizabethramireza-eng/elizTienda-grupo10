"use client";
// =============================================================
// Pagina /admin: un formulario para crear productos (POST)
// y una tabla para borrarlos (DELETE).
// =============================================================

import { useEffect, useState } from "react";
import { borrarProducto, crearProducto, listarProductos } from "../../lib/api";
import { nombreCategoria } from "../../lib/formato";

// Los valores vacios del formulario. Se usan al empezar y al guardar
const VACIO = {
    nombre: "",
    categoria: "iluminacion",
    precio: "",
    wattsAntes: "",
    wattsDespues: "",
    horasDia: "",
};

export default function Admin() {
    const [productos, setProductos] = useState([]);
    const [formulario, setFormulario] = useState(VACIO);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    // cargar: pide la lista a la API y la guarda en el estado
    async function cargar() {
        try {
            setError("");
            setProductos(await listarProductos());
        } catch (err) {
            setError(err.message);
        }
    }

    // Al abrir la pagina, carga la tabla una vez
    useEffect(() => {
        cargar();
    }, []);

    // cambiar: un solo manejador para todos los campos.
    // [name]: usa el nombre del campo como clave del objeto
    function cambiar(evento) {
        const { name, value } = evento.target;
        setFormulario((actual) => ({ ...actual, [name]: value }));
    }

    // guardar: envia el formulario con POST. Los campos numericos se convierten con Number
    async function guardar(evento) {
        evento.preventDefault();
        setError("");
        setMensaje("");
        try {
            const nuevo = await crearProducto({
                nombre: formulario.nombre,
                categoria: formulario.categoria,
                precio: Number(formulario.precio),
                wattsAntes: Number(formulario.wattsAntes),
                wattsDespues: Number(formulario.wattsDespues),
                horasDia: Number(formulario.horasDia),
            });
            setMensaje(`Producto "${nuevo.nombre}" creado.`);
            setFormulario(VACIO);
            await cargar();
        } catch (err) {
            // La API responde 400 con el motivo: se muestra tal cual
            setError(err.message);
        }
    }

    // borrar: pide confirmacion y luego envia DELETE
    async function borrar({ id, nombre }) {
        if (!window.confirm(`¿Borrar "${nombre}"?`)) return;
        setError("");
        setMensaje("");
        try {
            await borrarProducto(id);
            setMensaje(`Producto "${nombre}" borrado.`);
            await cargar();
        } catch (err) {
            // Si el producto esta en un pedido, la API responde 409 con el motivo
            setError(err.message);
        }
    }

    return (
        <>
            <section className="seccion">
                <h2>Administración de productos</h2>

                {error && (
                    <p className="mensaje error" role="alert">
                        {error}
                    </p>
                )}
                {mensaje && <p className="mensaje ok">{mensaje}</p>}

                <form onSubmit={guardar} className="formulario">
                    <h3>Nuevo producto</h3>

                    <label htmlFor="nombre">Nombre</label>
                    <input id="nombre" name="nombre" className="campo" value={formulario.nombre} onChange={cambiar} required />

                    <label htmlFor="categoria">Categoría</label>
                    <select id="categoria" name="categoria" className="campo" value={formulario.categoria} onChange={cambiar}>
                        <option value="iluminacion">Iluminación</option>
                        <option value="electrodomesticos">Electrodomésticos</option>
                        <option value="solar">Energía solar</option>
                    </select>

                    <label htmlFor="precio">Precio (COP)</label>
                    <input id="precio" name="precio" type="number" className="campo" value={formulario.precio} onChange={cambiar} required />

                    <label htmlFor="wattsAntes">Potencia del equipo viejo (W)</label>
                    <input id="wattsAntes" name="wattsAntes" type="number" className="campo" value={formulario.wattsAntes} onChange={cambiar} required />

                    <label htmlFor="wattsDespues">Potencia del equipo nuevo (W)</label>
                    <input id="wattsDespues" name="wattsDespues" type="number" className="campo" value={formulario.wattsDespues} onChange={cambiar} required />

                    <label htmlFor="horasDia">Horas de uso al día</label>
                    <input id="horasDia" name="horasDia" type="number" step="0.1" className="campo" value={formulario.horasDia} onChange={cambiar} required />

                    <button type="submit" className="boton">
                        Guardar producto
                    </button>
                </form>
            </section>

            <section className="seccion">
                <h2>Productos</h2>
                <table className="tabla">
                    <caption>Productos registrados en la API</caption>
                    <thead>
                        <tr>
                            <th scope="col">Nombre</th>
                            <th scope="col">Categoría</th>
                            <th scope="col">Precio</th>
                            <th scope="col">Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((producto) => (
                            <tr key={producto.id}>
                                <td>{producto.nombre}</td>
                                <td>{nombreCategoria(producto.categoria)}</td>
                                <td>{producto.precio.toLocaleString("es-CO")}</td>
                                <td>
                                    <button className="boton secundario" onClick={() => borrar(producto)}>
                                        Borrar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </>
    );
}
