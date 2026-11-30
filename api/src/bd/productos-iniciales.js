// =============================================================
// Los productos con los que arranca la base de datos.
// Son 8 productos en 3 categorías (la EA3 pide mínimo 8 y 3 categorías).
// Los nombres de las categorías son los mismos que usa el frontend:
//   iluminacion · electrodomesticos · solar
// =============================================================

// Arreglo de objetos literales: cada producto tiene sus datos con nombre
export const productosIniciales = [
    { nombre: "Bombillo LED 9 W", categoria: "iluminacion", precio: 8900,
      wattsAntes: 60, wattsDespues: 9, horasDia: 5 },
    { nombre: "Panel LED 18 W", categoria: "iluminacion", precio: 35000,
      wattsAntes: 40, wattsDespues: 18, horasDia: 8 },
    { nombre: "Reflector LED 50 W", categoria: "iluminacion", precio: 59000,
      wattsAntes: 250, wattsDespues: 50, horasDia: 6 },
    { nombre: "Nevera eficiente", categoria: "electrodomesticos", precio: 1890000,
      wattsAntes: 80, wattsDespues: 51, horasDia: 24 },
    { nombre: "Ventilador de torre de 45 W", categoria: "electrodomesticos", precio: 320000,
      wattsAntes: 75, wattsDespues: 45, horasDia: 12 },
    { nombre: "Aire acondicionado inverter", categoria: "electrodomesticos", precio: 2100000,
      wattsAntes: 1400, wattsDespues: 900, horasDia: 6 },
    { nombre: "Calentador solar de agua", categoria: "solar", precio: 1200000,
      wattsAntes: 3500, wattsDespues: 0, horasDia: 0.5 },
    { nombre: "Kit de panel solar 550 W", categoria: "solar", precio: 2400000,
      wattsAntes: 550, wattsDespues: 0, horasDia: 4.5 }
];