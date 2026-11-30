// =============================================================
// Pagina de inicio (/): la portada con el efecto de El Niño 2026.
// Es un componente de servidor: no tiene estado, solo muestra contenido.
// =============================================================

import Link from "next/link";

export default function Inicio() {
    return (
        <section className="seccion">
            <h2>El Niño 2026 subió el precio de la energía</h2>
            <p>
                Con El Niño llueve menos, bajan los embalses y la energía se encarece. El precio de bolsa
                pasó de <strong>212 COP/kWh</strong> en enero a <strong>942 COP/kWh</strong> en agosto:
                <strong> se multiplicó por 4,4</strong>.
            </p>
            <p>
                Cambiar un equipo viejo por uno eficiente baja la factura todos los meses. Con una tarifa de
                <strong> $960,34 por kWh</strong>, un bombillo de 60 W encendido 5 horas al día cuesta unos
                $8.643 al mes; el LED de 9 W, unos $1.296.
            </p>
            <Link className="boton" href="/catalogo">
                Ver el catálogo
            </Link>
        </section>
    );
}
