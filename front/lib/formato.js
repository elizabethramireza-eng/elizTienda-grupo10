// =============================================================
// Funciones para mostrar datos en la pantalla.
// No calculan ahorros: esos ya llegan calculados desde la API.
// =============================================================

// Los nombres bonitos de cada categoria (los datos llevan la clave sin tildes)
const NOMBRES_CATEGORIA = {
    iluminacion: "Iluminación",
    electrodomesticos: "Electrodomésticos",
    solar: "Energía solar",
};

// nombreCategoria: "iluminacion" -> "Iluminación". Si no existe, "Otra"
export function nombreCategoria(categoria) {
    return NOMBRES_CATEGORIA[categoria] ?? "Otra";
}

// pesos: 8900 -> "$8.900"
export function pesos(valor) {
    return "$" + Math.round(valor).toLocaleString("es-CO");
}
