// =============================================================
// Una sola conexion a la base de datos para toda la API.
// Los repositorios importan "bd" desde aqui.
// Antes de arrancar la API, hay que correr: npm run crear-bd
// =============================================================

import { abrirBD } from "./conexion.js";

// Se abre una vez, al cargar el modulo, y se reutiliza en todas las consultas
export const bd = abrirBD();