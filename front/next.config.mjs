// =============================================================
// Configuracion de Next.js.
// output: "export" genera archivos HTML, CSS y JavaScript estaticos
// en la carpeta front/out. No hace falta un servidor de Next.js.
// =============================================================

const nextConfig = {
    output: "export",
    turbopack: {
        root: import.meta.dirname,
    },
};

export default nextConfig;