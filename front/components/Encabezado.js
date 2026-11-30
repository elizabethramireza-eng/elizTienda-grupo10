// =============================================================
// Componente Encabezado: el titulo de la tienda y el menu.
// Recibe la lista de enlaces por props.
// =============================================================

import Link from "next/link";

// Encabezado({ enlaces }): la destructuracion saca "enlaces" directamente de las props
export default function Encabezado({ enlaces }) {
    return (
        <header className="encabezado">
            <h1>elizTienda</h1>
            <p>Equipos que gastan menos energía, para pagar menos cuando El Niño sube la factura.</p>
            <nav className="menu">
                {/* map: un Link por cada enlace. key identifica cada elemento de la lista */}
                {enlaces.map(({ href, texto }) => (
                    <Link key={href} href={href}>
                        {texto}
                    </Link>
                ))}
            </nav>
        </header>
    );
}
