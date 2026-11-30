// =============================================================
// Layout raiz: lo que se repite en TODAS las paginas
// (la fuente, el encabezado con el menu y el pie).
// =============================================================

import { Poppins } from "next/font/google";
import "./globals.css";
import Encabezado from "../components/Encabezado";

// Poppins de Google Fonts. Next.js la descarga al compilar y la sirve desde el propio sitio
const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
});

export const metadata = {
    title: "elizTienda · Equipos que ahorran energía",
    description: "Tienda de equipos eficientes para pagar menos energía en tiempos de El Niño.",
};

// Los enlaces del menu: un arreglo de objetos que se pasa al componente por props
const ENLACES = [
    { href: "/", texto: "Inicio" },
    { href: "/catalogo", texto: "Catálogo" },
    { href: "/admin", texto: "Administración" },
];

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className={poppins.className}>
                <div className="contenedor">
                    <Encabezado enlaces={ENLACES} />
                    <main>{children}</main>
                    <footer className="pie">
                        <p>Ingeniería Web I · IU Digital de Antioquia · 2026-2</p>
                    </footer>
                </div>
            </body>
        </html>
    );
}
