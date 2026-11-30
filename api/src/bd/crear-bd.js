// =============================================================
// Script: npm run crear-bd
// Crea las tablas de la base de datos y carga los productos iniciales.
// ATENCION: borra las tablas que existan y las vuelve a crear.
// Todos los datos guardados se pierden, por eso es el script
// para arrancar de cero, no para usar en producción.
// =============================================================

import { abrirBD, RUTA_BD } from "./conexion.js";
import { productosIniciales } from "./productos-iniciales.js";

// ESQUEMA: las tablas, en SQL. Cada CREATE TABLE define las columnas y sus reglas
const ESQUEMA = `
    -- productos: el catálogo de la tienda
    CREATE TABLE IF NOT EXISTS productos (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre        TEXT    NOT NULL,
        categoria     TEXT    NOT NULL CHECK (categoria IN ('iluminacion', 'electrodomesticos', 'solar')),
        precio        INTEGER NOT NULL CHECK (precio > 0),
        watts_antes   REAL    NOT NULL CHECK (watts_antes >= 0),
        watts_despues REAL    NOT NULL CHECK (watts_despues >= 0),
        horas_dia     REAL    NOT NULL CHECK (horas_dia > 0 AND horas_dia <= 24)
    );

    -- pedidos: cada compra, con el nombre del cliente, la fecha y el total
    CREATE TABLE IF NOT EXISTS pedidos (
        id             INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente_nombre TEXT    NOT NULL,
        fecha          TEXT    NOT NULL,   -- fecha en formato ISO 8601, por ejemplo 2026-11-29T21:00:00.000Z
        total          INTEGER NOT NULL CHECK (total >= 0)
    );

    -- pedido_items: los productos de cada pedido (una fila por producto)
    CREATE TABLE IF NOT EXISTS pedido_items (
        pedido_id       INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
        producto_id     INTEGER NOT NULL REFERENCES productos(id),
        cantidad        INTEGER NOT NULL CHECK (cantidad > 0),
        precio_unitario INTEGER NOT NULL,
        PRIMARY KEY (pedido_id, producto_id)
    );
`;

// crearBD: borra y vuelve a crear las tablas, y carga los productos.
function crearBD() {
    const bd = abrirBD();

    // Borra las tablas en orden inverso a sus llaves foraneas
    bd.exec("DROP TABLE IF EXISTS pedido_items;");
    bd.exec("DROP TABLE IF EXISTS pedidos;");
    bd.exec("DROP TABLE IF EXISTS productos;");

    // Crea las tablas nuevas
    bd.exec(ESQUEMA);

    // prepare: la consulta se compila una vez. ? son los valores que se llenan despues
    const insertar = bd.prepare(`
        INSERT INTO productos (nombre, categoria, precio, watts_antes, watts_despues, horas_dia)
        VALUES (?, ?, ?, ?, ?, ?)
    `);

    // TRANSACCION: o se cargan todos los productos, o ninguno.
    // Si algo falla a mitad, ROLLBACK deshace lo que se alcanzo a escribir
    bd.exec("BEGIN");
    try {
        // for...of: una vuelta por cada producto del arreglo
        for (const producto of productosIniciales) {
            insertar.run(
                producto.nombre,
                producto.categoria,
                producto.precio,
                producto.wattsAntes,
                producto.wattsDespues,
                producto.horasDia
            );
        }
        bd.exec("COMMIT");
    } catch (error) {
        bd.exec("ROLLBACK");
        throw error;
    }

    // Cuenta los productos para confirmar que se cargaron
    const { total } = bd.prepare("SELECT COUNT(*) AS total FROM productos").get();
    console.log(`Base de datos lista en ${RUTA_BD}`);
    console.log(`Productos cargados: ${total}`);

    bd.close();
}

crearBD();