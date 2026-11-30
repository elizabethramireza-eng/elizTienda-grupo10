// =============================================================
// Conexion a la base de datos SQLite.
// Usa el modulo node:sqlite que trae Node.js: no hay que instalar nada.
// El archivo de la base de datos es api/datos/tienda.db.
// =============================================================

import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// import.meta.url: la ubicacion de ESTE archivo (api/src/bd/conexion.js).
// Subimos dos carpetas (.. ..) para llegar a api/ y entramos a datos/.
const carpetaBd = dirname(fileURLToPath(import.meta.url));
const carpetaDatos = join(carpetaBd, "..", "..", "datos");

// La ruta del archivo .db. Se exporta para que otros modulos la conozcan
export const RUTA_BD = join(carpetaDatos, "tienda.db");

// abrirBD: abre la base de datos y devuelve la conexion.
// Si la carpeta datos/ no existe, la crea.
export function abrirBD() {
    mkdirSync(carpetaDatos, { recursive: true });

    // DatabaseSync: la conexion. Si el archivo no existe, SQLite lo crea
    const bd = new DatabaseSync(RUTA_BD);

    // PRAGMA foreign_keys = ON: SQLite no revisa las llaves foraneas por defecto.
    // Con esto, un pedido no puede apuntar a un producto que no existe
    bd.exec("PRAGMA foreign_keys = ON;");

    return bd;
}