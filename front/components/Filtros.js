// =============================================================
// Componente Filtros: un boton por categoria.
// Props: las opciones, la opcion activa y la funcion que se llama al elegir una.
// =============================================================

// Filtros({ opciones, activa, onElegir })
export default function Filtros({ opciones, activa, onElegir }) {
    return (
        <div className="filtros">
            {opciones.map(({ valor, texto }) => (
                // Condicional en la clase: el boton elegido se pinta de verde
                <button
                    key={valor}
                    className={valor === activa ? "filtro activo" : "filtro"}
                    onClick={() => onElegir(valor)}
                >
                    {texto}
                </button>
            ))}
        </div>
    );
}
