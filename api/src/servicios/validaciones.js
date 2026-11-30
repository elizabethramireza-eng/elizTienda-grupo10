// =============================================================
// Reglas reutilizables para validar los datos que llegan a la API.
// Cada funcion devuelve el valor limpio, o lanza ErrorValidacion.
// =============================================================

import { ErrorValidacion } from "./errores.js";

// validarTexto: el valor debe ser texto, sin espacios sobrantes, con largo entre minimo y maximo
export function validarTexto(valor, campo, minimo, maximo) {
    if (typeof valor !== "string") {
        throw new ErrorValidacion(`'${campo}' debe ser texto.`);
    }
    const limpio = valor.trim();
    if (limpio.length < minimo || limpio.length > maximo) {
        throw new ErrorValidacion(`'${campo}' debe tener entre ${minimo} y ${maximo} caracteres.`);
    }
    return limpio;
}

// validarNumero: un numero (decimal permitido) entre minimo y maximo
export function validarNumero(valor, campo, minimo, maximo = Infinity) {
    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < minimo || valor > maximo) {
        throw new ErrorValidacion(`'${campo}' debe ser un número mayor o igual a ${minimo}${maximo !== Infinity ? ` y menor o igual a ${maximo}` : ""}.`);
    }
    return valor;
}

// validarEntero: un numero entero entre minimo y maximo
export function validarEntero(valor, campo, minimo, maximo = Infinity) {
    if (!Number.isInteger(valor) || valor < minimo || valor > maximo) {
        throw new ErrorValidacion(`'${campo}' debe ser un número entero mayor o igual a ${minimo}${maximo !== Infinity ? ` y menor o igual a ${maximo}` : ""}.`);
    }
    return valor;
}