// =============================================================
// Reglas de negocio: cuanto ahorra cada producto.
// Es la misma formula de la tienda del frontend, pero aqui vive
// en el servidor, que es la fuente de verdad.
// =============================================================

// Tarifa de la factura del EA1: 960,34 COP por kWh
export const TARIFA = 960.34;

// Dias de un mes, para pasar el ahorro de un dia al de un mes
const DIAS_MES = 30;

// ahorroKwhMes: kWh que ahorra un producto en un mes.
// (vatios viejos - vatios nuevos) x horas al dia x dias / 1000
export function ahorroKwhMes(producto) {
    return (producto.wattsAntes - producto.wattsDespues) * producto.horasDia * DIAS_MES / 1000;
}

// ahorroPesosMes: pesos que ahorra un producto en un mes
export function ahorroPesosMes(producto) {
    return ahorroKwhMes(producto) * TARIFA;
}

// redondear: deja un numero con la cantidad de decimales indicada
function redondear(valor, decimales) {
    const factor = 10 ** decimales;
    return Math.round(valor * factor) / factor;
}

// conAhorro: devuelve el producto con sus dos calculos de ahorro ya hechos.
// ...producto copia todas las propiedades del producto original
export function conAhorro(producto) {
    return {
        ...producto,
        ahorroKwhMes: redondear(ahorroKwhMes(producto), 1),
        ahorroPesosMes: Math.round(ahorroPesosMes(producto)),
    };
}